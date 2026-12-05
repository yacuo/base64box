import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const packagesDir = join(root, "packages");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

const packages = readdirSync(packagesDir).filter((name) =>
  existsSync(join(packagesDir, name, "package.json")),
);

for (const name of packages) {
  process.stdout.write(`\n▶ building @base64box/${name}\n`);
  execFileSync(npm, ["run", "build", "-w", `@base64box/${name}`], {
    cwd: root,
    stdio: "inherit",
  });
}

process.stdout.write(`\n✓ built ${packages.length} packages\n`);
