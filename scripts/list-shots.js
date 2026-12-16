// Scans docs for <Shot ... /> without src and writes image-requests.csv.
// Run: npm run shots
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const docsDir = path.join(root, "docs");
const shotsDir = path.join(root, "src", "assets", "shots");
const have = new Set(
  fs.existsSync(shotsDir)
    ? fs.readdirSync(shotsDir).map((f) => f.replace(/\.[^.]+$/, ""))
    : []
);
const rows = [["id", "page", "size", "description"]];

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (/\.mdx?$/.test(name)) scan(full);
  }
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}=(?:"([^"]*)"|'([^']*)')`));
  return m ? m[1] ?? m[2] : "";
}

function scan(file) {
  const text = fs.readFileSync(file, "utf8");
  for (const m of text.matchAll(/<Shot\b[\s\S]*?\/>/g)) {
    const tag = m[0];
    if (attr(tag, "src") || have.has(attr(tag, "id"))) continue;
    rows.push([
      attr(tag, "id"),
      path.relative(docsDir, file),
      attr(tag, "size"),
      attr(tag, "desc") || attr(tag, "alt"),
    ]);
  }
}

walk(docsDir);
const csv = rows
  .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
  .join("\n");
fs.writeFileSync(path.join(root, "image-requests.csv"), csv + "\n");
console.log(`${rows.length - 1} screenshot(s) still needed -> image-requests.csv`);
