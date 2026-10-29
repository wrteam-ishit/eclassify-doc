// Replaces @@key@@ tokens with values from src/data/versions.json and
// @@paths.key@@ tokens with values from src/data/paths.json.
// Works in prose, inline code, fenced code and link URLs, where <Ver /> cannot be used.
// An unknown key fails the build.
const fs = require("fs");
const path = require("path");

// Read the data files on every run, not once at start-up, so edits to
// versions.json or paths.json show up without restarting the dev server.
function load(name) {
  return JSON.parse(
    fs.readFileSync(path.join(__dirname, "../src/data", name), "utf8")
  );
}

const TOKEN = /@@([a-z0-9_.]+)@@/g;

function lookup(key, versions, paths) {
  if (key.startsWith("paths.")) {
    const k = key.slice("paths.".length);
    return k.startsWith("_") ? undefined : paths[k];
  }
  return key.startsWith("_") ? undefined : versions[key];
}

function replace(value, file, data) {
  return value.replace(TOKEN, (_, key) => {
    const found = lookup(key, data.versions, data.paths);
    if (found === undefined) {
      throw new Error(
        `Unknown token @@${key}@@ in ${file && file.path ? file.path : "a doc"}`
      );
    }
    return String(found);
  });
}

function walk(node, file, data) {
  if (typeof node.value === "string" && TOKEN.test(node.value)) {
    TOKEN.lastIndex = 0;
    node.value = replace(node.value, file, data);
  }
  TOKEN.lastIndex = 0;
  if (typeof node.url === "string" && TOKEN.test(node.url)) {
    TOKEN.lastIndex = 0;
    node.url = replace(node.url, file, data);
  }
  TOKEN.lastIndex = 0;
  if (Array.isArray(node.children)) {
    node.children.forEach((child) => walk(child, file, data));
  }
}

module.exports = function remarkVersionTokens() {
  return (tree, file) =>
    walk(tree, file, { versions: load("versions.json"), paths: load("paths.json") });
};
