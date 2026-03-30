import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn, spawnSync } from "node:child_process";

const npxCommand = process.platform === "win32" ? "npx.cmd" : "npx";
const syncScript = fileURLToPath(new URL("./sync-video-registry.mjs", import.meta.url));
const DEFAULT_ASPECTS = ["4x3", "16x9"];
const ASPECT_PRESETS = {
  "4x3": { width: 1440, height: 1080 },
  "16x9": { width: 1920, height: 1080 },
};

const args = process.argv.slice(2);
const forwardedArgs = [];

let composition = "can";
let output = null;
let dryRun = false;
let width = null;
let height = null;
const requestedAspects = [];

const parseAspectValues = (value) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const normalizeAspects = (values) => {
  const unique = [];

  for (const value of values) {
    if (!(value in ASPECT_PRESETS)) {
      console.error(`Unsupported aspect: ${value}`);
      console.error(`Supported aspects: ${Object.keys(ASPECT_PRESETS).join(", ")}`);
      process.exit(1);
    }

    if (!unique.includes(value)) {
      unique.push(value);
    }
  }

  if (unique.length === 0) {
    console.error("At least one aspect must be provided.");
    process.exit(1);
  }

  return unique;
};

const appendSuffixToOutput = (outputPath, suffix) => {
  const parsed = path.parse(outputPath);
  const baseName = parsed.ext ? parsed.name : parsed.base;
  const fileName = parsed.ext
    ? `${baseName}-${suffix}${parsed.ext}`
    : `${baseName}-${suffix}`;

  return parsed.dir ? path.join(parsed.dir, fileName) : fileName;
};

const parseDimension = (value, name) => {
  if (value === undefined) {
    console.error(`Missing value for --${name}.`);
    process.exit(1);
  }

  const dimension = Number(value);

  if (!Number.isFinite(dimension) || dimension <= 0) {
    console.error(`${name} must be a positive number.`);
    process.exit(1);
  }

  return dimension;
};

const buildRenderArgs = (resolvedOutput, resolvedWidth, resolvedHeight) => {
  const renderArgs = ["remotion", "render", composition, resolvedOutput];

  if (resolvedWidth !== null) {
    renderArgs.push("--width", String(resolvedWidth));
  }

  if (resolvedHeight !== null) {
    renderArgs.push("--height", String(resolvedHeight));
  }

  renderArgs.push(...forwardedArgs);

  return renderArgs;
};

const printHelp = () => {
  console.log(`
Usage:
  npm run export
  npm run export -- --composition adc-dac
  npm run export -- --aspect 16x9
  npm run export -- --aspect 4x3,16x9 --output out/custom.mp4
  npm run export -- --composition can --codec h264 --scale 0.5
  npm run export -- --frames 0-300 --concurrency 4

Script options:
  -c, --composition <id>   Composition ID, default: can
  -a, --aspect <list>      Aspect list. Default: 4x3,16x9
  -o, --output <path>      Output file. Multi-aspect export appends suffix automatically
  --dry-run                Print the final remotion commands and resolved output paths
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

  if (arg === "--aspect" || arg === "-a") {
    requestedAspects.push(...parseAspectValues(args[i + 1] ?? ""));
    i += 1;
    continue;
  }

  if (arg.startsWith("--aspect=")) {
    requestedAspects.push(...parseAspectValues(arg.slice("--aspect=".length)));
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

  if (arg === "--width") {
    width = parseDimension(args[i + 1], "width");
    i += 1;
    continue;
  }

  if (arg.startsWith("--width=")) {
    width = parseDimension(arg.slice("--width=".length), "width");
    continue;
  }

  if (arg === "--height") {
    height = parseDimension(args[i + 1], "height");
    i += 1;
    continue;
  }

  if (arg.startsWith("--height=")) {
    height = parseDimension(arg.slice("--height=".length), "height");
    continue;
  }

  forwardedArgs.push(arg);
}

const syncResult = spawnSync(process.execPath, [syncScript], {
  stdio: "inherit",
});

if ((syncResult.status ?? 0) !== 0) {
  process.exit(syncResult.status ?? 1);
}

const aspects = requestedAspects.length > 0
  ? normalizeAspects(requestedAspects)
  : [...DEFAULT_ASPECTS];

const defaultOutput = `out/${composition}-video.mp4`;
const resolvedOutputs = aspects.map((aspect) => {
  const preset = ASPECT_PRESETS[aspect];
  const resolvedWidth = width ?? preset.width;
  const resolvedHeight = height ?? preset.height;
  const resolvedOutput = output
    ? aspects.length === 1
      ? output
      : appendSuffixToOutput(output, aspect)
    : aspects.length === 1
      ? defaultOutput
      : `out/${composition}-video-${aspect}.mp4`;

  return {
    label: aspect,
    output: resolvedOutput,
    finalArgs: buildRenderArgs(resolvedOutput, resolvedWidth, resolvedHeight),
  };
});

if (dryRun) {
  for (const item of resolvedOutputs) {
    console.log(`Resolved output (${item.label}): ${item.output}`);
    console.log([npxCommand, ...item.finalArgs].join(" "));
  }

  process.exit(0);
}

const runRender = (finalArgs) => {
  return new Promise((resolve, reject) => {
    const child = spawn(npxCommand, finalArgs, {
      stdio: "inherit",
      shell: process.platform === "win32",
    });

    child.on("error", reject);
    child.on("exit", (code, signal) => resolve({ code, signal }));
  });
};

for (const item of resolvedOutputs) {
  console.log(`Rendering ${composition} (${item.label}) -> ${item.output}`);
  const { code, signal } = await runRender(item.finalArgs);

  if (signal) {
    process.kill(process.pid, signal);
    break;
  }

  if ((code ?? 0) !== 0) {
    process.exit(code ?? 1);
  }
}
