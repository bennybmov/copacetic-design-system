// Builds dist/design-system.css from src/ and renders the gallery into site/.
// Usage: node scripts/build.mjs
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const pkg = JSON.parse(read("package.json"));

// Order matters: vendor first, then tokens, then the house layer, then screen patterns.
export const SOURCES = [
  "src/vendor/govuk-frontend-6.5.1_moj-frontend-11.1.0.min.css",
  "src/tokens.css",
  "src/house.css",
  "src/patterns.css",
];

// Strips comments and collapses whitespace. Leaves quoted strings alone.
export function minify(css) {
  let out = "";
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (ch === '"' || ch === "'") {
      const end = css.indexOf(ch, i + 1);
      out += css.slice(i, end + 1);
      i = end;
    } else if (ch === "/" && css[i + 1] === "*") {
      i = css.indexOf("*/", i + 2) + 1;
    } else {
      out += ch;
    }
  }
  return out
    .replace(/\s+/g, " ")
    .replace(/\s*([{};,>])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}
export function buildCss() {
  const body = SOURCES.map((p, i) => (i === 0 ? read(p).trim() : minify(read(p)))).join("");
  const hash = createHash("sha256").update(body).digest("hex").slice(0, 12);
  const banner =
    `/* Copacetic design system ${pkg.version} (${hash}). ` +
    `Forked from GOV.UK Frontend 6.5.1 and MOJ Frontend 11.1.0. ` +
    `MIT licence. https://github.com/bennybmov/copacetic-design-system */`;
  return { css: `${banner}\n${body}\n`, version: pkg.version, hash };
}

function buildGallery(css) {
  const shell = read("gallery/shell.html");
  const pagesDir = join(root, "gallery/pages");
  const pages = readdirSync(pagesDir)
    .filter((f) => f.endsWith(".html"))
    .sort()
    .map((f) => {
      const raw = readFileSync(join(pagesDir, f), "utf8");
      const meta = Object.fromEntries(
        [...raw.matchAll(/^<!--\s*(\w+):\s*(.*?)\s*-->$/gm)].map((m) => [m[1], m[2]]),
      );
      return { file: f.replace(/^\d+-/, ""), order: f, title: meta.title, nav: meta.nav ?? meta.title, body: raw };
    });
  rmSync(join(root, "site"), { recursive: true, force: true });
  mkdirSync(join(root, "site"), { recursive: true });
  writeFileSync(join(root, "site/design-system.css"), css.css);
  for (const page of pages) {
    const nav = pages
      .map((p) => {
        const current = p.file === page.file ? ' aria-current="page"' : "";
        return `<a class="cds-shell-header__link" href="${p.file}"${current}>${p.nav}</a>`;
      })
      .join("\n          ");
    const html = shell
      .replaceAll("{{title}}", page.title)
      .replace("{{nav}}", nav)
      .replace("{{version}}", `${css.version} (${css.hash})`)
      .replace("{{body}}", page.body.replace(/^<!--\s*\w+:.*-->\n/gm, ""));
    writeFileSync(join(root, "site", page.file), html);
  }
  return pages.length;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const css = buildCss();
  mkdirSync(join(root, "dist"), { recursive: true });
  writeFileSync(join(root, "dist/design-system.css"), css.css);
  const n = buildGallery(css);
  console.log(`Built design system ${css.version} (${css.hash}): dist/design-system.css, ${n} gallery pages in site/.`);
}
