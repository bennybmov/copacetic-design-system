// tsc leaves relative imports without extensions; Node's ESM loader needs them. Adds ".js" in dist/react.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "../dist/react");
for (const f of readdirSync(dir).filter((f) => f.endsWith(".js") || f.endsWith(".d.ts"))) {
  const p = join(dir, f);
  writeFileSync(p, readFileSync(p, "utf8").replace(/(from\s+["'])(\.\/[\w-]+)(["'])/g, "$1$2.js$3"));
}
