import { chmodSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, "..");

for (const hook of ["pre-commit", "pre-push"]) {
  chmodSync(join(repositoryRoot, ".githooks", hook), 0o755);
}

execFileSync("git", ["config", "core.hooksPath", ".githooks"], {
  cwd: repositoryRoot,
  stdio: "inherit",
});

console.log("Installed LivingNotes Git hooks from .githooks/.");
