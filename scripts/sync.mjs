// Copies the built design system into every app listed in local/apps.json, and reports which apps are behind.
// Usage:
//   node scripts/sync.mjs status          list every app and the version it carries
//   node scripts/sync.mjs sync [id ...]   copy dist/ and react/ into apps with sync: true (or only the ids given)
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const projects = process.env.APPS_ROOT ?? join(root, "..", "..");
const registry = join(root, "local/apps.json");
if (!existsSync(registry)) {
  console.error("No local/apps.json. Copy apps.example.json to local/apps.json and list your apps.");
  process.exit(1);
}
const { apps } = JSON.parse(readFileSync(registry, "utf8"));
const distPath = join(root, "dist/design-system.css");
if (!existsSync(distPath)) {
  console.error("No dist/design-system.css. Run npm run build first.");
  process.exit(1);
}
const dist = readFileSync(distPath, "utf8");
const BANNER = /^\/\* Copacetic design system (\S+) \(([0-9a-f]+)\)/;
const [, version, hash] = dist.match(BANNER);
const stamp = `// Copacetic design system ${version} (${hash}).`;

const reactFiles = readdirSync(join(root, "react")).filter((f) => /\.tsx?$/.test(f));
const reactBody = (f) => readFileSync(join(root, "react", f), "utf8");
// "use client" must stay the first statement, so the stamp goes after it.
const stampReact = (src) => (src.startsWith('"use client";') ? src.replace('"use client";\n', `"use client";\n${stamp}\n`) : `${stamp}\n${src}`);

function cssState(app) {
  const p = join(projects, app.path, app.css);
  if (!existsSync(p)) return { label: "missing", current: false };
  const head = readFileSync(p, "utf8").slice(0, 400);
  const m = head.match(BANNER);
  if (m) return { label: `${m[1]} (${m[2]})`, current: m[2] === hash };
  return { label: "unversioned copy", current: false };
}

function reactState(app) {
  if (!app.react) return { label: "n/a", current: true };
  const dir = join(projects, app.path, app.react);
  if (!existsSync(dir)) return { label: "not installed", current: false };
  const stale = reactFiles.filter((f) => {
    const p = join(dir, f);
    return !existsSync(p) || readFileSync(p, "utf8") !== stampReact(reactBody(f));
  });
  return stale.length ? { label: `behind (${stale.join(", ")})`, current: false } : { label: "current", current: true };
}

function status() {
  console.log(`Source: ${version} (${hash})\n`);
  const rows = apps.map((a) => {
    const exists = existsSync(join(projects, a.path));
    const css = exists ? cssState(a) : { label: "app folder not found", current: false };
    const react = exists ? reactState(a) : { label: "-", current: false };
    const state = css.current && react.current ? "current" : a.sync ? "BEHIND" : "tracked only";
    return [a.id, state, css.label, react.label];
  });
  const head = ["App", "State", "CSS", "React components"];
  const widths = head.map((h, i) => Math.max(h.length, ...rows.map((r) => String(r[i]).length)));
  const line = (r) => r.map((c, i) => String(c).padEnd(widths[i])).join("  ");
  console.log(line(head));
  console.log(widths.map((w) => "-".repeat(w)).join("  "));
  rows.forEach((r) => console.log(line(r)));
  const behind = rows.filter((r) => r[1] === "BEHIND").length;
  console.log(behind ? `\n${behind} app(s) behind. Run: npm run sync` : "\nEvery synced app is current.");
}

function sync(ids) {
  const targets = apps.filter((a) => (ids.length ? ids.includes(a.id) : a.sync));
  const unknown = ids.filter((id) => !apps.some((a) => a.id === id));
  if (unknown.length) {
    console.error(`Unknown app id(s): ${unknown.join(", ")}. See local/apps.json.`);
    process.exit(1);
  }
  for (const app of targets) {
    const base = join(projects, app.path);
    if (!existsSync(base)) {
      console.log(`skip  ${app.id}: folder not found (${app.path})`);
      continue;
    }
    const cssPath = join(base, app.css);
    mkdirSync(dirname(cssPath), { recursive: true });
    writeFileSync(cssPath, dist);
    let note = "css";
    if (app.react) {
      const dir = join(base, app.react);
      mkdirSync(dir, { recursive: true });
      for (const f of reactFiles) writeFileSync(join(dir, f), stampReact(reactBody(f)));
      note += ` + ${reactFiles.length} react files`;
    }
    console.log(`sync  ${app.id}: ${note} -> ${version} (${hash})`);
  }
}

const [cmd = "status", ...rest] = process.argv.slice(2);
if (cmd === "status") status();
else if (cmd === "sync") sync(rest);
else {
  console.error("Usage: node scripts/sync.mjs status | sync [id ...]");
  process.exit(1);
}
