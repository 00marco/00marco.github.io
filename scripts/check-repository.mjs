import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const mode = process.argv[2];

if (!new Set(["--staged", "--all"]).has(mode)) {
  console.error("Usage: node scripts/check-repository.mjs --staged|--all");
  process.exit(2);
}

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const warningLimit = 2 * 1024 * 1024;
const hardLimit = 5 * 1024 * 1024;
const existingLargeFiles = new Map([
  ["public/images/landing/games/decay-step-3-hold.gif", 11 * 1024 * 1024],
]);
const failures = [];
const warnings = [];

function git(arguments_, options = {}) {
  return execFileSync("git", arguments_, {
    cwd: repositoryRoot,
    encoding: options.encoding ?? "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: options.stdio,
  });
}

function splitNull(value) {
  return value.split("\0").filter(Boolean);
}

function stagedFiles() {
  return splitNull(git(["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"]));
}

function trackedFiles() {
  return splitNull(git(["ls-files", "-z"]));
}

function indexBuffer(file) {
  return git(["show", `:${file}`], { encoding: "buffer" });
}

function workingBuffer(file) {
  return readFileSync(join(repositoryRoot, file));
}

function fileBuffer(file) {
  return mode === "--staged" ? indexBuffer(file) : workingBuffer(file);
}

function fileSize(file) {
  if (mode === "--staged") {
    return Number(git(["cat-file", "-s", `:${file}`]).trim());
  }

  return statSync(join(repositoryRoot, file)).size;
}

function isBinary(buffer) {
  return buffer.subarray(0, 8192).includes(0);
}

function isForbiddenPath(file) {
  const base = file.split("/").at(-1) ?? file;
  const allowedEnvironmentExamples = new Set([".env.example", ".env.sample", ".env.template"]);

  if (base.startsWith(".env") && !allowedEnvironmentExamples.has(base)) return true;
  if (/^(credentials|secrets?)(\.|$)/i.test(base)) return true;
  if (/\.(pem|key|p12|pfx|mobileprovision)$/i.test(base)) return true;
  if (/^(\.DS_Store|Thumbs\.db|desktop\.ini)$/i.test(base)) return true;
  if (/\.(log|tmp|swp|swo)$/i.test(base)) return true;
  if (/^(node_modules|dist|\.astro|\.obsidian)(\/|$)/.test(file)) return true;

  return false;
}

const privateKeyHeader = ["-----BEGIN ", "PRIVATE KEY-----"].join("");
const secretPatterns = [
  ["private key", new RegExp(privateKeyHeader.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))],
  ["AWS access key", /AKIA[A-Z0-9]{16}/],
  ["GitHub token", /gh[pousr]_[A-Za-z0-9]{30,}/],
  ["OpenAI-style key", /sk-[A-Za-z0-9_-]{20,}/],
  ["Slack token", /xox[baprs]-[A-Za-z0-9-]{20,}/],
  ["Google API key", /AIza[0-9A-Za-z_-]{35}/],
  ["Stripe live key", /(?:sk|rk)_live_[0-9A-Za-z]{20,}/],
  [
    "literal secret assignment",
    /(?:api[_-]?key|client[_-]?secret|access[_-]?token|password)\s*[:=]\s*["'][^"'\n]{16,}["']/i,
  ],
];

function scanText(file, text) {
  if (/^(<<<<<<< |=======\s*$|>>>>>>> )/m.test(text)) {
    failures.push(`${file}: unresolved merge-conflict marker`);
  }

  for (const [label, pattern] of secretPatterns) {
    if (pattern.test(text)) failures.push(`${file}: possible ${label}`);
  }

  if (extname(file).toLowerCase() === ".json") {
    try {
      JSON.parse(text);
    } catch (error) {
      failures.push(`${file}: invalid JSON (${error.message})`);
    }
  }
}

function validateMarkdownLinks(file, text, availableFiles) {
  const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;

  for (const match of text.matchAll(linkPattern)) {
    let target = match[1].trim().replace(/^<|>$/g, "").split("#")[0];
    if (!target || /^(https?:|mailto:|tel:|data:)/.test(target)) continue;

    try {
      target = decodeURIComponent(target);
    } catch {
      failures.push(`${file}: invalid encoded link ${match[1]}`);
      continue;
    }

    const relative = normalize(join(dirname(file), target)).replaceAll("\\", "/");
    const onDisk = existsSync(resolve(repositoryRoot, relative));
    const inIndex = availableFiles.has(relative) || [...availableFiles].some((entry) => entry.startsWith(`${relative}/`));

    if (!onDisk && !inIndex) failures.push(`${file}: broken relative link ${match[1]}`);
  }
}

const files = mode === "--staged" ? stagedFiles() : trackedFiles();
const availableFiles = new Set(trackedFiles());

for (const file of files) {
  if (isForbiddenPath(file)) {
    failures.push(`${file}: forbidden generated, temporary, credential, or private file`);
    continue;
  }

  const absolutePath = join(repositoryRoot, file);
  if (mode === "--all" && !existsSync(absolutePath)) continue;

  const size = fileSize(file);
  const allowedMaximum = existingLargeFiles.get(file) ?? hardLimit;
  if (size > allowedMaximum) {
    failures.push(`${file}: ${(size / 1024 / 1024).toFixed(1)} MB exceeds ${(allowedMaximum / 1024 / 1024).toFixed(0)} MB limit`);
  } else if (size > warningLimit) {
    warnings.push(`${file}: large file (${(size / 1024 / 1024).toFixed(1)} MB)`);
  }

  const buffer = fileBuffer(file);
  if (isBinary(buffer)) continue;

  const text = buffer.toString("utf8");
  scanText(file, text);
  if (extname(file).toLowerCase() === ".md") validateMarkdownLinks(file, text, availableFiles);
}

if (mode === "--staged") {
  try {
    git(["diff", "--cached", "--check"], { stdio: "pipe" });
  } catch (error) {
    failures.push(`staged diff check failed:\n${error.stdout?.toString() ?? error.message}`);
  }
} else {
  const branch = git(["branch", "--show-current"]).trim();
  if (branch === "main") warnings.push("pushing directly from main; consider a feature branch when review is useful");
}

for (const warning of warnings) console.warn(`warning: ${warning}`);

if (failures.length > 0) {
  console.error("\nRepository checks failed:\n");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`${mode === "--staged" ? "Staged" : "Repository"} checks passed (${files.length} files checked).`);
