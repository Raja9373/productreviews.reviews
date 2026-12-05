import { spawn } from "node:child_process";
import path from "node:path";

const rawArgs = process.argv.slice(2);
const nextArgs = ["dev"];

let hasHost = false;
let hasPort = false;

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];

  // Translate Vite-style `--host` / `--host=...` to Next.js `-H`
  if (arg === "--host") {
    const nextVal = rawArgs[i + 1];
    hasHost = true;
    if (nextVal && !nextVal.startsWith("-")) {
      nextArgs.push("-H", nextVal);
      i += 1;
    } else {
      nextArgs.push("-H", "0.0.0.0");
    }
    continue;
  }

  if (arg.startsWith("--host=")) {
    const value = arg.slice("--host=".length) || "0.0.0.0";
    hasHost = true;
    nextArgs.push("-H", value);
    continue;
  }

  if (arg === "-H" || arg === "--hostname" || arg.startsWith("--hostname=")) {
    hasHost = true;
    nextArgs.push(arg);
    if ((arg === "-H" || arg === "--hostname") && rawArgs[i + 1]) {
      nextArgs.push(rawArgs[i + 1]);
      i += 1;
    }
    continue;
  }

  if (arg === "-p" || arg === "--port" || arg.startsWith("--port=")) {
    hasPort = true;
    nextArgs.push(arg);
    if ((arg === "-p" || arg === "--port") && rawArgs[i + 1]) {
      nextArgs.push(rawArgs[i + 1]);
      i += 1;
    }
    continue;
  }

  nextArgs.push(arg);
}

if (!hasHost) {
  nextArgs.push("-H", "0.0.0.0");
}
if (!hasPort) {
  nextArgs.push("-p", "3000");
}

const nextBin = path.resolve(process.cwd(), "node_modules", ".bin", "next");
const child = spawn(nextBin, nextArgs, { stdio: "inherit" });

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    child.kill(signal);
  });
}

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
