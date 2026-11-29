import { spawn } from "node:child_process";
const args = process.argv.slice(2),
  nextArgs = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--host") nextArgs.push("--hostname", args[++i]);
  else if (args[i] !== "--strictPort") nextArgs.push(args[i]);
}
const child = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "dev", ...nextArgs],
  { stdio: "inherit" },
);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => child.kill(signal));
child.on("exit", (code) => process.exit(code ?? 1));
