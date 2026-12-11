#!/usr/bin/env node
/**
 * STRICTLY FOR LOCAL DEVELOPMENT & TESTING ONLY.
 * Never used in production (production uses Cloudflare Pages Functions + Cloudflare D1 env.DB).
 *
 * Applies migrations/0001_certificates.sql to a local SQLite database using Node's built-in node:sqlite,
 * compiles functions/*.ts into a D1-compatible harness, and serves both ./out static files and /api/*.
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { DatabaseSync } from "node:sqlite";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, "out");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const MIGRATIONS_DIR = path.join(ROOT_DIR, "migrations");
const LOCAL_DIR = path.join(ROOT_DIR, ".local-d1");
const COMPILED_DIR = path.join(LOCAL_DIR, "compiled-functions");

const DB_PATH = process.env.LOCAL_SQLITE_PATH || path.join(LOCAL_DIR, "kre8ech.sqlite");
const PORT = Number(process.env.CERT_DEV_PORT || 8788);
const HOST = process.env.CERT_DEV_HOST || "127.0.0.1";

function loadDotEnvLocal() {
  const envPath = path.join(ROOT_DIR, ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadDotEnvLocal();

/** Minimal Cloudflare D1Database adapter backed by Node 24 node:sqlite (dev/test only) */
function createLocalD1Adapter(sqliteDb) {
  function makePrepared(query, boundParams = []) {
    return {
      bind(...values) {
        const sanitized = values.map((v) => (v === undefined ? null : v));
        return makePrepared(query, sanitized);
      },
      async first(colName) {
        const stmt = sqliteDb.prepare(query);
        const row = stmt.get(...boundParams);
        if (!row) return null;
        if (colName) return row[colName] ?? null;
        return { ...row };
      },
      async all() {
        const stmt = sqliteDb.prepare(query);
        const rows = stmt.all(...boundParams).map((r) => ({ ...r }));
        return { results: rows, success: true };
      },
      async run() {
        const stmt = sqliteDb.prepare(query);
        const info = stmt.run(...boundParams);
        return {
          success: true,
          meta: {
            changes: Number(info.changes || 0),
            last_row_id: Number(info.lastInsertRowid || 0)
          }
        };
      }
    };
  }

  return {
    prepare(query) {
      return makePrepared(query, []);
    },
    async batch(statements) {
      const results = [];
      sqliteDb.exec("BEGIN");
      try {
        for (const st of statements) {
          results.push(await st.all());
        }
        sqliteDb.exec("COMMIT");
        return results;
      } catch (err) {
        sqliteDb.exec("ROLLBACK");
        throw err;
      }
    }
  };
}

/** Transpile functions/*.ts to ESM in .local-d1/compiled-functions/ */
function compileFunctionsTree() {
  const srcRoot = path.join(ROOT_DIR, "functions");
  fs.rmSync(COMPILED_DIR, { recursive: true, force: true });
  fs.mkdirSync(COMPILED_DIR, { recursive: true });

  // Symlink node_modules inside .local-d1/compiled-functions so pdf-lib & qrcode resolve cleanly
  const targetModules = path.join(ROOT_DIR, "node_modules");
  const linkModules = path.join(COMPILED_DIR, "node_modules");
  if (!fs.existsSync(linkModules)) {
    fs.symlinkSync(targetModules, linkModules, "dir");
  }
  fs.writeFileSync(
    path.join(COMPILED_DIR, "package.json"),
    JSON.stringify({ type: "module" }, null, 2)
  );

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      const rel = path.relative(srcRoot, fullPath);
      const outPath = path.join(COMPILED_DIR, rel);
      if (entry.isDirectory()) {
        fs.mkdirSync(outPath, { recursive: true });
        walk(fullPath);
      } else if (entry.name.endsWith(".ts")) {
        const source = fs.readFileSync(fullPath, "utf8");
        // Rewrite relative imports (from "../lib/foo" -> "../lib/foo.mjs")
        const rewritten = source.replace(
          /from\s+(["'])(\.\.?\/[^"']+?)(?<!\.mjs|\.js)\1/g,
          'from $1$2.mjs$1'
        );
        const compiled = ts.transpileModule(rewritten, {
          compilerOptions: {
            target: ts.ScriptTarget.ES2022,
            module: ts.ModuleKind.ESNext,
            moduleResolution: ts.ModuleResolutionKind.Bundler
          }
        });
        fs.writeFileSync(outPath.replace(/\.ts$/, ".mjs"), compiled.outputText);
      }
    }
  }

  walk(srcRoot);
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".woff2": "font/woff2"
};

function serveStaticFile(reqPath, res) {
  const cleanPath = decodeURIComponent(reqPath.split("?")[0]);
  const candidates = [];
  const baseRoot = fs.existsSync(OUT_DIR) ? OUT_DIR : PUBLIC_DIR;

  const normalized = cleanPath.replace(/^\/+/, "");
  if (!normalized) {
    candidates.push(path.join(baseRoot, "index.html"));
  } else {
    candidates.push(path.join(baseRoot, normalized));
    candidates.push(path.join(baseRoot, normalized, "index.html"));
    candidates.push(path.join(baseRoot, `${normalized}.html`));
    if (baseRoot !== PUBLIC_DIR) {
      candidates.push(path.join(PUBLIC_DIR, normalized));
    }
  }

  for (const filePath of candidates) {
    const resolved = path.resolve(filePath);
    if (!resolved.startsWith(baseRoot) && !resolved.startsWith(PUBLIC_DIR)) continue;
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      const ext = path.extname(resolved).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      fs.createReadStream(resolved).pipe(res);
      return true;
    }
  }
  return false;
}

function applyMigrations(sqliteDb) {
  sqliteDb.exec(
    `CREATE TABLE IF NOT EXISTS _local_migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL);`
  );
  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith(".sql"))
    .sort();
  for (const file of files) {
    const existing = sqliteDb
      .prepare("SELECT name FROM _local_migrations WHERE name = ?")
      .get(file);
    if (existing) continue;
    const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), "utf8");
    sqliteDb.exec(sql);
    sqliteDb
      .prepare("INSERT INTO _local_migrations (name, applied_at) VALUES (?, datetime('now'))")
      .run(file);
  }
}

async function main() {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const sqliteDb = new DatabaseSync(DB_PATH);
  sqliteDb.exec("PRAGMA foreign_keys = ON;");
  applyMigrations(sqliteDb);

  const d1Adapter = createLocalD1Adapter(sqliteDb);
  compileFunctionsTree();

  const routeMap = new Map([
    ["/api/admin/auth", path.join(COMPILED_DIR, "api/admin/auth.mjs")],
    ["/api/admin/storage", path.join(COMPILED_DIR, "api/admin/storage.mjs")],
    ["/api/admin/templates", path.join(COMPILED_DIR, "api/admin/templates/index.mjs")],
    ["/api/admin/templates/preview", path.join(COMPILED_DIR, "api/admin/templates/preview.mjs")],
    ["/api/students", path.join(COMPILED_DIR, "api/students/index.mjs")],
    ["/api/students/session", path.join(COMPILED_DIR, "api/students/session.mjs")],
    ["/api/students/lookup", path.join(COMPILED_DIR, "api/students/lookup.mjs")],
    ["/api/certificates", path.join(COMPILED_DIR, "api/certificates/index.mjs")],
    ["/api/certificates/issue", path.join(COMPILED_DIR, "api/certificates/issue.mjs")],
    ["/api/certificates/revoke", path.join(COMPILED_DIR, "api/certificates/revoke.mjs")],
    ["/api/certificates/verify", path.join(COMPILED_DIR, "api/certificates/verify.mjs")],
    ["/api/certificates/pdf", path.join(COMPILED_DIR, "api/certificates/pdf.mjs")],
    ["/api/codelab/execute", path.join(COMPILED_DIR, "api/codelab/execute.mjs")]
  ]);

  const loadedHandlers = new Map();
  for (const [route, filePath] of routeMap.entries()) {
    loadedHandlers.set(route, await import(pathToFileURL(filePath).href));
  }

  const server = http.createServer(async (req, res) => {
    const urlObj = new URL(req.url || "/", `http://${HOST}:${PORT}`);
    const pathname = urlObj.pathname.replace(/\/+$/, "") || "/";

    const handlerMod = loadedHandlers.get(pathname);
    if (handlerMod) {
      const method = (req.method || "GET").toUpperCase();
      const fnName = `onRequest${method[0]}${method.slice(1).toLowerCase()}`;
      const fn = handlerMod[fnName] || handlerMod.onRequest;
      if (!fn) {
        res.writeHead(405, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: `Method ${method} not allowed` }));
        return;
      }

      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const bodyBuffer = Buffer.concat(chunks);

      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) {
        if (typeof v === "string") headers.set(k, v);
        else if (Array.isArray(v)) headers.set(k, v.join(", "));
      }

      const webReq = new Request(urlObj.toString(), {
        method,
        headers,
        body: method === "GET" || method === "HEAD" ? undefined : bodyBuffer
      });

      const env = {
        DB: d1Adapter,
        ADMIN_PASSCODE_HASH: process.env.ADMIN_PASSCODE_HASH,
        CERT_SIGNING_SECRET: process.env.CERT_SIGNING_SECRET,
        NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || `http://${HOST}:${PORT}`,
        GOOGLE_USERINFO_ENDPOINT: process.env.GOOGLE_USERINFO_ENDPOINT,
        JUDGE0_API_URL: process.env.JUDGE0_API_URL,
        JUDGE0_AUTH_TOKEN: process.env.JUDGE0_AUTH_TOKEN,
        JUDGE0_RAPIDAPI_KEY: process.env.JUDGE0_RAPIDAPI_KEY,
        JUDGE0_RAPIDAPI_HOST: process.env.JUDGE0_RAPIDAPI_HOST
      };

      try {
        const webRes = await fn({ request: webReq, env });
        const outHeaders = {};
        webRes.headers.forEach((v, k) => {
          if (k.toLowerCase() === "set-cookie") return;
          outHeaders[k] = v;
        });
        const setCookies =
          typeof webRes.headers.getSetCookie === "function"
            ? webRes.headers.getSetCookie()
            : webRes.headers.has("set-cookie")
            ? [webRes.headers.get("set-cookie")]
            : [];
        if (setCookies.length > 0) {
          outHeaders["set-cookie"] = setCookies;
        }
        res.writeHead(webRes.status, outHeaders);
        const buf = Buffer.from(await webRes.arrayBuffer());
        res.end(buf);
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: err instanceof Error ? err.message : String(err) }));
      }
      return;
    }

    if (serveStaticFile(urlObj.pathname, res)) return;

    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not Found");
  });

  server.listen(PORT, HOST, () => {
    console.log(`KRE8ECH Local Cloudflare D1 Dev Server running at http://${HOST}:${PORT}`);
    console.log(`Local SQLite DB: ${DB_PATH}`);
    if (!process.env.ADMIN_PASSCODE_HASH || !process.env.CERT_SIGNING_SECRET) {
      console.warn(
        "WARNING: ADMIN_PASSCODE_HASH or CERT_SIGNING_SECRET is not set. Admin login and signed PDF endpoints will return 503 until configured in env or .env.local."
      );
    }
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
