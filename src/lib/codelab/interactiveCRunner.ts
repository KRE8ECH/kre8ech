export type InteractiveCStage = "loading" | "compiling" | "running";

export interface InteractiveCRunCallbacks {
  onStage?: (stage: InteractiveCStage, warnings?: string) => void;
  onStdout: (text: string) => void;
  onStderr: (text: string) => void;
  onStdinRequest: (fnName: string) => void;
  onCompileError: (compileOutput: string) => void;
  onDone: (result: {
    exitCode: number;
    runtimeError: string | null;
    elapsedSec: string;
    stopped?: boolean;
  }) => void;
}

const WORKER_URL = "/workers/c-interactive-worker.js?v=2";

// Keep one warm worker alive across route/question changes so TCC + sysroot + Binaryen
// are downloaded and initialized only once per browser tab.
let sharedWorker: Worker | null = null;
let sharedActiveRunId = 0;
let sharedCallbacks: InteractiveCRunCallbacks | null = null;
let sharedAwaitingStdin = false;

function handleSharedMessage(event: MessageEvent) {
  const msg = event.data;
  if (!msg || !sharedCallbacks) return;
  if (msg.type === "prewarmed") return;
  if (msg.runId !== undefined && msg.runId !== sharedActiveRunId) return;

  switch (msg.type) {
    case "status":
      sharedCallbacks.onStage?.(msg.stage, msg.warnings);
      break;
    case "stdout":
      sharedCallbacks.onStdout(msg.text);
      break;
    case "stderr":
      sharedCallbacks.onStderr(msg.text);
      break;
    case "stdin_request":
      sharedAwaitingStdin = true;
      sharedCallbacks.onStdinRequest(msg.fn || "scanf");
      break;
    case "compile_error":
      sharedAwaitingStdin = false;
      sharedCallbacks.onCompileError(msg.compileOutput || "Compilation failed.");
      break;
    case "done":
      sharedAwaitingStdin = false;
      sharedCallbacks.onDone({
        exitCode: msg.exitCode ?? 0,
        runtimeError: msg.runtimeError ?? null,
        elapsedSec: msg.elapsedSec ?? "0.00",
        stopped: Boolean(msg.stopped)
      });
      break;
  }
}

function handleSharedError(err: ErrorEvent) {
  const cbs = sharedCallbacks;
  terminateSharedWorker();
  cbs?.onDone({
    exitCode: -1,
    runtimeError: err?.message || "Interactive C runtime worker error.",
    elapsedSec: "0.00"
  });
}

function ensureSharedWorker(): Worker {
  if (!sharedWorker) {
    sharedWorker = new Worker(WORKER_URL, { type: "module" });
    sharedWorker.onmessage = handleSharedMessage;
    sharedWorker.onerror = handleSharedError;
  }
  return sharedWorker;
}

function terminateSharedWorker() {
  if (sharedWorker) {
    sharedWorker.terminate();
    sharedWorker = null;
  }
  sharedCallbacks = null;
  sharedAwaitingStdin = false;
}

export function codeLikelyNeedsInteractiveStdin(code: string): boolean {
  const cleaned = code
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ")
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");
  return /\b(?:scanf|vscanf|fscanf|fgets|gets|getchar|fgetc|getc|getline|getdelim|fread)\b/.test(
    cleaned
  );
}

export class InteractiveCRunner {
  private instanceRunId = 0;

  public prewarm(includeBinaryen = false): void {
    if (typeof window === "undefined" || typeof Worker === "undefined") return;
    const worker = ensureSharedWorker();
    worker.postMessage({ type: "prewarm", includeBinaryen });
  }

  public start(code: string, callbacks: InteractiveCRunCallbacks): number {
    sharedActiveRunId += 1;
    const runId = sharedActiveRunId;
    this.instanceRunId = runId;
    sharedCallbacks = callbacks;
    sharedAwaitingStdin = false;

    const worker = ensureSharedWorker();
    worker.postMessage({ type: "run", runId, code });
    return runId;
  }

  public sendInput(text: string): void {
    if (!sharedWorker || this.instanceRunId !== sharedActiveRunId) return;
    sharedAwaitingStdin = false;
    sharedWorker.postMessage({ type: "stdin_reply", text });
  }

  public stop(): void {
    if (this.instanceRunId !== sharedActiveRunId) return;
    const cbs = sharedCallbacks;
    sharedActiveRunId += 1;

    // If paused waiting for user input, cancel gracefully so the warm worker stays alive!
    if (sharedWorker && sharedAwaitingStdin) {
      sharedAwaitingStdin = false;
      sharedCallbacks = null;
      sharedWorker.postMessage({ type: "stdin_cancel" });
      cbs?.onDone({
        exitCode: 130,
        runtimeError: null,
        elapsedSec: "0.00",
        stopped: true
      });
      return;
    }

    // Actively executing synchronous WASM (e.g. infinite loop) — terminate to interrupt immediately.
    terminateSharedWorker();
    cbs?.onDone({
      exitCode: 130,
      runtimeError: null,
      elapsedSec: "0.00",
      stopped: true
    });
  }

  /**
   * Releases active UI callbacks on unmount while keeping the warm worker alive
   * for subsequent CodeLab pages/questions.
   */
  public detach(): void {
    if (this.instanceRunId === sharedActiveRunId) {
      if (sharedWorker && sharedAwaitingStdin) {
        sharedWorker.postMessage({ type: "stdin_cancel" });
        sharedAwaitingStdin = false;
      }
      sharedCallbacks = null;
    }
  }

  public destroy(): void {
    terminateSharedWorker();
  }
}
