import { execSync, spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";

const rawArgs = process.argv.slice(2);
const nextArgs = ["dev"];

let targetHost = "0.0.0.0";
let targetPort = "3000";
let hasHost = false;
let hasPort = false;

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];

  // Translate Vite-style `--host` / `--host=...` to Next.js `-H`
  if (arg === "--host") {
    const nextVal = rawArgs[i + 1];
    hasHost = true;
    if (nextVal && !nextVal.startsWith("-")) {
      targetHost = nextVal;
      nextArgs.push("-H", nextVal);
      i += 1;
    } else {
      targetHost = "0.0.0.0";
      nextArgs.push("-H", "0.0.0.0");
    }
    continue;
  }

  if (arg.startsWith("--host=")) {
    const value = arg.slice("--host=".length) || "0.0.0.0";
    hasHost = true;
    targetHost = value;
    nextArgs.push("-H", value);
    continue;
  }

  if (arg === "-H" || arg === "--hostname" || arg.startsWith("--hostname=")) {
    hasHost = true;
    nextArgs.push(arg);
    if ((arg === "-H" || arg === "--hostname") && rawArgs[i + 1]) {
      targetHost = rawArgs[i + 1];
      nextArgs.push(rawArgs[i + 1]);
      i += 1;
    } else if (arg.startsWith("--hostname=")) {
      targetHost = arg.slice("--hostname=".length) || "0.0.0.0";
    }
    continue;
  }

  if (arg === "-p" || arg === "--port" || arg.startsWith("--port=")) {
    hasPort = true;
    nextArgs.push(arg);
    if ((arg === "-p" || arg === "--port") && rawArgs[i + 1]) {
      targetPort = rawArgs[i + 1];
      nextArgs.push(rawArgs[i + 1]);
      i += 1;
    } else if (arg.startsWith("--port=")) {
      targetPort = arg.slice("--port=".length) || "3000";
    }
    continue;
  }

  nextArgs.push(arg);
}

if (!hasHost) {
  nextArgs.push("-H", targetHost);
}
if (!hasPort) {
  nextArgs.push("-p", targetPort);
}

function isPortBusy(portNum, host) {
  return new Promise((resolve) => {
    const tester = net.createServer();
    tester.once("error", (err) => {
      resolve(err && err.code === "EADDRINUSE");
    });
    tester.once("listening", () => {
      tester.close(() => resolve(false));
    });
    tester.listen(Number(portNum), host);
  });
}

async function clearStaleNextProcesses(portNum, host) {
  const lockFile = path.resolve(process.cwd(), ".next", "dev", "lock");
  const busy = await isPortBusy(portNum, host);

  if (busy) {
    try {
      execSync('pkill -9 -f "next-server" || true', { stdio: "ignore" });
      execSync('pkill -9 -f "node_modules/.bin/next" || true', { stdio: "ignore" });
    } catch {
      // Ignore cleanup errors when no matching processes exist
    }
    await new Promise((r) => setTimeout(r, 350));
  }

  if (fs.existsSync(lockFile)) {
    try {
      fs.rmSync(lockFile, { force: true });
    } catch {
      // Ignore lock cleanup failure
    }
  }
}

await clearStaleNextProcesses(targetPort, targetHost);

const nextBin = path.resolve(process.cwd(), "node_modules", ".bin", "next");
const child = spawn(nextBin, nextArgs, { stdio: "inherit" });

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => {
    if (!child.killed) {
      child.kill(signal);
    }
  });
}

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
