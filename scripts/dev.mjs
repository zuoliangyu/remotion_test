import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const npxCommand = process.platform === "win32" ? "npx.cmd" : "npx";
const extraArgs = process.argv.slice(2);
const syncScript = fileURLToPath(new URL("./sync-video-registry.mjs", import.meta.url));

const syncResult = spawnSync(process.execPath, [syncScript], {
  stdio: "inherit",
});

if ((syncResult.status ?? 0) !== 0) {
  process.exit(syncResult.status ?? 1);
}

const child = spawn(npxCommand, ["remotion", "studio", ...extraArgs], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
