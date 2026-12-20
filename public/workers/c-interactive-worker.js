// KRE8ECH CodeLab Interactive C Worker (tinyc-web + lazy Binaryen Asyncify + BigInt shims + compile cache)
const CANCEL_TOKEN = Symbol("KRE8ECH_STDIN_CANCEL");

let coreModsPromise = null;
let binaryenPromise = null;
let tccPromise = null;
let tccMessages = [];
let pendingStdinResolve = null;

// Small LRU cache of compiled WASM artifacts keyed by exact C source code.
// Executing still runs fresh every time and always prompts for fresh stdin.
const COMPILE_CACHE_MAX = 12;
const compileCache = new Map();

function stripCommentsAndStrings(src) {
  return String(src || "")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ")
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");
}

function sourceNeedsAsyncify(src) {
  const cleaned = stripCommentsAndStrings(src);
  return /\b(?:scanf|vscanf|fscanf|fgets|gets|getchar|fgetc|getc|getline|getdelim|fread)\b/.test(
    cleaned
  );
}

async function loadCoreModules() {
  if (!coreModsPromise) {
    coreModsPromise = Promise.all([
      import("/codelab-wasm/index.mjs"),
      import("/codelab-wasm/runtime-shims.mjs"),
      import("/codelab-wasm/asyncify.mjs")
    ]).then(([tinycMod, shimsMod, asyncifyMod]) => ({
      tinycMod,
      shimsMod,
      asyncifyMod
    }));
  }
  return coreModsPromise;
}

async function loadBinaryen() {
  if (!binaryenPromise) {
    binaryenPromise = import("/codelab-wasm/binaryen.mjs").then(
      (binaryenMod) => binaryenMod.default || binaryenMod
    );
  }
  return binaryenPromise;
}

async function getTcc() {
  if (!tccPromise) {
    tccPromise = (async () => {
      const { tinycMod } = await loadCoreModules();
      return tinycMod.loadTinyc({
        target: "wasm32-wasi",
        sysroot: true,
        baseUrl: `${self.location.origin}/codelab-wasm/`,
        io: {
          err: (msg) => tccMessages.push(String(msg)),
          out: () => {}
        }
      });
    })();
  }
  return tccPromise;
}

function filterTccNoise(messages) {
  return messages.filter(
    (m) =>
      !m.includes("TMP_MAX redefined") &&
      !m.startsWith("In file included from <string>:1:\n/sysroot/include/stdio.h:80:")
  );
}

function getCachedCompile(key) {
  const entry = compileCache.get(key);
  if (!entry) return null;
  // Refresh LRU order
  compileCache.delete(key);
  compileCache.set(key, entry);
  return entry;
}

function setCachedCompile(key, value) {
  if (compileCache.has(key)) compileCache.delete(key);
  compileCache.set(key, value);
  while (compileCache.size > COMPILE_CACHE_MAX) {
    const oldestKey = compileCache.keys().next().value;
    compileCache.delete(oldestKey);
  }
}

function addLongLongShims(imports) {
  const mask64 = (x) => BigInt.asIntN(64, x);
  const umask64 = (x) => BigInt.asUintN(64, x);
  const INT64_MIN = -(1n << 63n);

  imports.env.__divdi3 = (a, b) => {
    const ba = BigInt.asIntN(64, BigInt(a));
    const bb = BigInt.asIntN(64, BigInt(b));
    if (bb === 0n) throw new Error("Runtime error: Integer divide by zero");
    if (ba === INT64_MIN && bb === -1n) return INT64_MIN;
    return mask64(ba / bb);
  };
  imports.env.__moddi3 = (a, b) => {
    const ba = BigInt.asIntN(64, BigInt(a));
    const bb = BigInt.asIntN(64, BigInt(b));
    if (bb === 0n) throw new Error("Runtime error: Integer modulo by zero");
    if (ba === INT64_MIN && bb === -1n) return 0n;
    return mask64(ba % bb);
  };
  imports.env.__udivdi3 = (a, b) => {
    const ba = BigInt.asUintN(64, BigInt(a));
    const bb = BigInt.asUintN(64, BigInt(b));
    if (bb === 0n) throw new Error("Runtime error: Unsigned integer divide by zero");
    return umask64(ba / bb);
  };
  imports.env.__umoddi3 = (a, b) => {
    const ba = BigInt.asUintN(64, BigInt(a));
    const bb = BigInt.asUintN(64, BigInt(b));
    if (bb === 0n) throw new Error("Runtime error: Unsigned integer modulo by zero");
    return umask64(ba % bb);
  };
  imports.env.__ashldi3 = (a, b) =>
    mask64(BigInt.asIntN(64, BigInt(a)) << (BigInt(b) & 63n));
  imports.env.__ashrdi3 = (a, b) =>
    mask64(BigInt.asIntN(64, BigInt(a)) >> (BigInt(b) & 63n));
  imports.env.__lshrdi3 = (a, b) =>
    umask64(BigInt.asUintN(64, BigInt(a)) >> (BigInt(b) & 63n));
}

function requestStdinFromUI(fnName) {
  return new Promise((resolve) => {
    pendingStdinResolve = resolve;
    self.postMessage({ type: "stdin_request", fn: fnName });
  });
}

async function prewarmRuntime(includeBinaryen) {
  try {
    await getTcc();
    if (includeBinaryen) {
      await loadBinaryen();
    }
    self.postMessage({ type: "prewarmed", includeBinaryen: Boolean(includeBinaryen) });
  } catch {
    // Non-fatal; actual Run will surface any load error cleanly.
  }
}

async function compileAndPrepare(sourceCode, runId) {
  const needsAsyncify = sourceNeedsAsyncify(sourceCode);
  const cacheKey = `${needsAsyncify ? "A" : "D"}:${sourceCode}`;
  const cached = getCachedCompile(cacheKey);
  if (cached) {
    return cached;
  }

  self.postMessage({ type: "status", runId, stage: "loading" });
  const { tinycMod } = await loadCoreModules();
  const tcc = await getTcc();

  // Only load Binaryen (14 MB) when this program actually reads stdin
  const binaryen = needsAsyncify ? await loadBinaryen() : null;

  self.postMessage({ type: "status", runId, stage: "compiling" });
  const startIdx = tccMessages.length;
  const state = tcc.createState();
  state.setOutputType(tinycMod.TCC_OUTPUT.EXE);

  let rc = -1;
  let compileException = null;
  try {
    rc = state.compileString(sourceCode);
  } catch (err) {
    compileException = err?.message || String(err);
  }

  const rawWarnings = filterTccNoise(tccMessages.slice(startIdx));
  if (compileException) rawWarnings.push(compileException);

  if (rc !== 0) {
    state.delete();
    return {
      ok: false,
      compileOutput: rawWarnings.join("\n").trim() || "Compilation failed."
    };
  }

  state.outputFile("/out.wasm");
  const rawBytes = tcc._exportFileRaw("/out.wasm");
  state.delete();

  const lib = tinycMod.libraryFromBytes("/out.wasm", rawBytes);
  let wasmBytes;

  if (needsAsyncify && binaryen) {
    const mod = binaryen.readBinary(lib.bodyBytes);
    mod.setFeatures(
      binaryen.Features.MutableGlobals |
        binaryen.Features.SignExt |
        binaryen.Features.NontrappingFPToInt |
        binaryen.Features.BulkMemory
    );
    mod.runPasses(["asyncify"]);
    wasmBytes = mod.emitBinary();
    mod.dispose();
  } else {
    // Copy slice so it stays detached from any internal buffer reuse
    wasmBytes = new Uint8Array(lib.bodyBytes);
  }

  const prepared = {
    ok: true,
    wasmBytes,
    warnings: rawWarnings.join("\n").trim(),
    needsAsyncify
  };
  setCachedCompile(cacheKey, prepared);
  return prepared;
}

async function runProgram(runId, sourceCode) {
  const startTime = performance.now();
  try {
    const compiled = await compileAndPrepare(sourceCode, runId);
    if (!compiled.ok) {
      self.postMessage({
        type: "compile_error",
        runId,
        compileOutput: compiled.compileOutput
      });
      return;
    }

    const { shimsMod, asyncifyMod } = await loadCoreModules();
    self.postMessage({
      type: "status",
      runId,
      stage: "running",
      warnings: compiled.warnings
    });

    let stdinBuf = "";
    let cancelled = false;
    const ensureStdin = async (fnName, skipWhitespace) => {
      const needsMore = skipWhitespace ? stdinBuf.trim().length === 0 : stdinBuf.length === 0;
      if (needsMore) {
        if (skipWhitespace) stdinBuf = "";
        const nextLine = await requestStdinFromUI(fnName);
        if (nextLine === CANCEL_TOKEN) {
          cancelled = true;
          throw CANCEL_TOKEN;
        }
        stdinBuf += nextLine;
      }
    };

    const memory = new WebAssembly.Memory({ initial: 256, maximum: 2048 });
    const holder = { memory };
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const io = {
      out(bytes) {
        const text = decoder.decode(bytes);
        if (text) self.postMessage({ type: "stdout", runId, text });
      },
      err(bytes) {
        const text = decoder.decode(bytes);
        if (text) self.postMessage({ type: "stderr", runId, text });
      },
      in() {
        if (stdinBuf.length === 0) return new Uint8Array(0);
        const bytes = encoder.encode(stdinBuf);
        stdinBuf = "";
        return bytes;
      }
    };

    const shims = shimsMod.createDefaultShims({ holder, io });

    if (compiled.needsAsyncify) {
      const baseScanf = shims.env.scanf;
      const baseFgets = shims.env.fgets;
      const baseGetchar = shims.env.getchar;
      const baseFgetc = shims.env.fgetc;

      shims.env.scanf = async (...args) => {
        await ensureStdin("scanf", true);
        return baseScanf(...args);
      };
      shims.env.fgets = async (...args) => {
        await ensureStdin("fgets", false);
        return baseFgets(...args);
      };
      shims.env.getchar = async (...args) => {
        await ensureStdin("getchar", false);
        return baseGetchar(...args);
      };
      shims.env.fgetc = async (...args) => {
        await ensureStdin("fgetc", false);
        return baseFgetc(...args);
      };
    }

    addLongLongShims(shims);

    let exitCode = null;
    if (typeof shims.env?.exit === "function") {
      const origExit = shims.env.exit;
      shims.env.exit = (code) => {
        exitCode = code;
        origExit(code);
      };
    }
    if (typeof shims.wasi_snapshot_preview1?.proc_exit === "function") {
      const origProcExit = shims.wasi_snapshot_preview1.proc_exit;
      shims.wasi_snapshot_preview1.proc_exit = (code) => {
        exitCode = code;
        origProcExit(code);
      };
    }

    shims.env.memory = memory;
    shims.env.__indirect_function_table = new WebAssembly.Table({
      initial: 256,
      element: "anyfunc"
    });
    shims.env.__memory_base = 65536;
    shims.env.__table_base = 1;
    shims.env.__stack_pointer = new WebAssembly.Global(
      { value: "i32", mutable: true },
      1048576
    );

    const { instance } = compiled.needsAsyncify
      ? await asyncifyMod.instantiate(compiled.wasmBytes, shims)
      : await WebAssembly.instantiate(compiled.wasmBytes, shims);

    holder.memory = instance.exports.memory ?? memory;
    if (typeof instance.exports.__tinyc_dylink_init === "function") {
      instance.exports.__tinyc_dylink_init();
    }

    let finalRc = 0;
    let runtimeError = null;
    try {
      const entry = instance.exports.main ?? instance.exports._start;
      finalRc = await entry(0, 0);
    } catch (err) {
      if (err === CANCEL_TOKEN || cancelled) {
        finalRc = 130;
        runtimeError = null;
      } else if (exitCode !== null) {
        finalRc = exitCode;
      } else {
        runtimeError = err?.message || String(err);
        finalRc = -1;
      }
    }

    const elapsedSec = ((performance.now() - startTime) / 1000).toFixed(2);
    self.postMessage({
      type: "done",
      runId,
      exitCode: typeof finalRc === "number" ? finalRc : 0,
      runtimeError,
      elapsedSec,
      stopped: finalRc === 130 && cancelled
    });
  } catch (err) {
    const elapsedSec = ((performance.now() - startTime) / 1000).toFixed(2);
    self.postMessage({
      type: "done",
      runId,
      exitCode: -1,
      runtimeError: err?.message || String(err),
      elapsedSec
    });
  }
}

self.onmessage = (event) => {
  const msg = event.data;
  if (!msg) return;
  if (msg.type === "prewarm") {
    prewarmRuntime(Boolean(msg.includeBinaryen));
  } else if (msg.type === "run") {
    pendingStdinResolve = null;
    runProgram(msg.runId, msg.code);
  } else if (msg.type === "stdin_reply") {
    if (pendingStdinResolve) {
      const resolve = pendingStdinResolve;
      pendingStdinResolve = null;
      resolve(String(msg.text ?? ""));
    }
  } else if (msg.type === "stdin_cancel") {
    if (pendingStdinResolve) {
      const resolve = pendingStdinResolve;
      pendingStdinResolve = null;
      resolve(CANCEL_TOKEN);
    }
  }
};
