import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { CliRunOptions, CliRunResult } from "./types.js";

const DEFAULT_CLI_TIMEOUT_MS = 120_000;

export async function withTempDir<T>(
  prefix: string,
  fn: (dir: string) => Promise<T>,
): Promise<T> {
  const safePrefix = prefix.endsWith("-") ? prefix : `${prefix}-`;
  const dir = await fs.promises.mkdtemp(path.join(os.tmpdir(), safePrefix));
  await fs.promises.chmod(dir, 0o700);
  try {
    return await fn(dir);
  } finally {
    await fs.promises.rm(dir, { recursive: true, force: true });
  }
}

export async function runCli(
  cmd: string,
  args: readonly string[],
  options: CliRunOptions = {},
): Promise<CliRunResult> {
  const startMs = Date.now();
  const timeoutMs = options.timeoutMs ?? DEFAULT_CLI_TIMEOUT_MS;

  const mergedEnv: NodeJS.ProcessEnv = { ...process.env };
  if (options.env) {
    for (const [k, v] of Object.entries(options.env)) {
      if (v === undefined) {
        delete mergedEnv[k];
      } else {
        mergedEnv[k] = v;
      }
    }
  }

  return await new Promise<CliRunResult>((resolve, reject) => {
    const child = spawn(cmd, [...args], {
      cwd: options.cwd,
      env: mergedEnv,
      shell: false,
      detached: true,
      stdio: ["ignore", "pipe", "pipe"],
    });

    const stdoutChunks: Buffer[] = [];
    const stderrChunks: Buffer[] = [];
    let timedOut = false;
    let settled = false;
    let killFallbackTimer: NodeJS.Timeout | undefined;

    child.stdout.on("data", (chunk: Buffer) => {
      stdoutChunks.push(chunk);
    });
    child.stderr.on("data", (chunk: Buffer) => {
      stderrChunks.push(chunk);
    });

    const killProcessGroup = (sig: NodeJS.Signals): void => {
      if (typeof child.pid !== "number") return;
      try {
        process.kill(-child.pid, sig);
      } catch {
        try {
          child.kill(sig);
        } catch {
          // Process already exited.
        }
      }
    };

    const timeoutTimer = setTimeout(() => {
      timedOut = true;
      killProcessGroup("SIGTERM");
      killFallbackTimer = setTimeout(() => {
        killProcessGroup("SIGKILL");
      }, 3_000);
      killFallbackTimer.unref();
    }, timeoutMs);

    const cleanupTimers = (): void => {
      clearTimeout(timeoutTimer);
      if (killFallbackTimer) {
        clearTimeout(killFallbackTimer);
      }
    };

    child.on("error", (err) => {
      cleanupTimers();
      if (settled) return;
      settled = true;
      reject(err);
    });

    child.on("close", (exitCode, signal) => {
      cleanupTimers();
      if (settled) return;
      settled = true;
      resolve({
        exitCode,
        signal,
        stdout: Buffer.concat(stdoutChunks).toString("utf8"),
        stderr: Buffer.concat(stderrChunks).toString("utf8"),
        durationMs: Date.now() - startMs,
        timedOut,
      });
    });
  });
}
