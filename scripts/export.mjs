import { spawn } from "node:child_process";

const npxCommand = process.platform === "win32" ? "npx.cmd" : "npx";

const args = process.argv.slice(2);
const forwardedArgs = [];

let composition = "can";
let output = null;
let dryRun = false;

const printHelp = () => {
  console.log(`
Usage:
  npm run export
  npm run export -- --output out/custom.mp4
  npm run export -- --composition can --codec h264 --scale 0.5
  npm run export -- --frames 0-300 --concurrency 4

Script options:
  -c, --composition <id>   Composition ID, default: can
  -o, --output <path>      Output file, default: out/<composition>-video.mp4
  --dry-run                Print the final remotion command and resolved output path
  -h, --help               Show this help

Any extra args are forwarded to:
  npx remotion render
`);
};

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];

  if (arg === "--help" || arg === "-h") {
    printHelp();
    process.exit(0);
  }

  if (arg === "--dry-run") {
    dryRun = true;
    continue;
  }

  if (arg === "--composition" || arg === "-c") {
    composition = args[i + 1] ?? composition;
    i += 1;
    continue;
  }

  if (arg.startsWith("--composition=")) {
    composition = arg.slice("--composition=".length) || composition;
    continue;
  }

  if (arg === "--output" || arg === "-o") {
    output = args[i + 1] ?? output;
    i += 1;
    continue;
  }

  if (arg.startsWith("--output=")) {
    output = arg.slice("--output=".length) || output;
    continue;
  }

  forwardedArgs.push(arg);
}

if (!output) {
  output = `out/${composition}-video.mp4`;
}

const finalArgs = ["remotion", "render", composition, output, ...forwardedArgs];

if (dryRun) {
  console.log(`Resolved output: ${output}`);
  console.log([npxCommand, ...finalArgs].join(" "));
  process.exit(0);
}

const child = spawn(
  npxCommand,
  finalArgs,
  {
    stdio: "inherit",
    shell: process.platform === "win32",
  },
);

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
