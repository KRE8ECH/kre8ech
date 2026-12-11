#!/usr/bin/env node
/**
 * Local development supervisor: runs BOTH the Cloudflare Pages Functions D1-emulated API server
 * (on 127.0.0.1:8788) AND `next dev` (on localhost:3000, proxying /api/* -> 127.0.0.1:8788)
 * so visiting http://localhost:3000/dashboard, /admin, and /verify-certificate works seamlessly.
 */

import { spawn } from "node:child_process";

const procs = [];

function launch(cmd, args, label) {
  const child = spawn(cmd, args, {
    stdio: "inherit",
    env: process.env
  });
  child.on("exit", (code, signal) => {
    if (signal !== "SIGTERM" && signal !== "SIGKILL") {
      console.error(`[${label}] exited (code=${code}, signal=${signal})`);
    }
  });
  procs.push(child);
  return child;
}

const apiProc = launch("node", ["scripts/local-d1-dev-server.mjs"], "cert-api");
const nextProc = launch("npx", ["next", "dev"], "next-dev");

function shutdown() {
  for (const p of procs) {
    try { p.kill("SIGTERM"); } catch {}
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

nextProc.on("exit", (code) => {
  try { apiProc.kill("SIGTERM"); } catch {}
  process.exit(code ?? 0);
});
