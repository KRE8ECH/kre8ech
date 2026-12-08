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

export class InteractiveCRunner {
  private worker: Worker | null = null;
  private activeRunId = 0;
  private callbacks: InteractiveCRunCallbacks | null = null;

  private ensureWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker("/workers/c-interactive-worker.js", {
        type: "module"
      });
      this.worker.onmessage = (event) => {
        const msg = event.data;
        if (!msg || !this.callbacks) return;
        if (msg.runId !== undefined && msg.runId !== this.activeRunId) return;

        switch (msg.type) {
          case "status":
            this.callbacks.onStage?.(msg.stage, msg.warnings);
            break;
          case "stdout":
            this.callbacks.onStdout(msg.text);
            break;
          case "stderr":
            this.callbacks.onStderr(msg.text);
            break;
          case "stdin_request":
            this.callbacks.onStdinRequest(msg.fn || "scanf");
            break;
          case "compile_error":
            this.callbacks.onCompileError(msg.compileOutput || "Compilation failed.");
            break;
          case "done":
            this.callbacks.onDone({
              exitCode: msg.exitCode ?? 0,
              runtimeError: msg.runtimeError ?? null,
              elapsedSec: msg.elapsedSec ?? "0.00"
            });
            break;
        }
      };
      this.worker.onerror = (err) => {
        const cbs = this.callbacks;
        this.destroy();
        cbs?.onDone({
          exitCode: -1,
          runtimeError: err?.message || "Interactive C runtime worker error.",
          elapsedSec: "0.00"
        });
      };
    }
    return this.worker;
  }

  public start(code: string, callbacks: InteractiveCRunCallbacks): number {
    this.activeRunId += 1;
    const runId = this.activeRunId;
    this.callbacks = callbacks;

    const worker = this.ensureWorker();
    worker.postMessage({ type: "run", runId, code });
    return runId;
  }

  public sendInput(text: string): void {
    if (!this.worker) return;
    this.worker.postMessage({ type: "stdin_reply", text });
  }

  public stop(): void {
    const cbs = this.callbacks;
    this.activeRunId += 1;
    this.destroy();
    cbs?.onDone({
      exitCode: 130,
      runtimeError: null,
      elapsedSec: "0.00",
      stopped: true
    });
  }

  public destroy(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.callbacks = null;
  }
}
