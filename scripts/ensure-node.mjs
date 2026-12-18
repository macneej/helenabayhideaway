// Refuse to run on the wrong Node. .nvmrc is the single source of truth.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pinned = readFileSync(join(root, ".nvmrc"), "utf8").trim().replace(/^v/, "");
const [pMajor, pMinor = "0", pPatch = "0"] = pinned.split(".").map(Number);
const [major, minor = 0, patch = 0] = process.versions.node.split(".").map(Number);

const tooOld =
  major !== pMajor ||
  minor < pMinor ||
  (minor === pMinor && patch < pPatch);

if (tooOld) {
  console.error(
    `\nThis app requires Node ${pinned} (see .nvmrc); you are running ${process.versions.node}.` +
      `\nRun: nvm install ${pinned} && nvm use ${pinned}\n`
  );
  process.exit(1);
}
