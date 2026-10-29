// Replaces @@key@@ tokens with values from src/data/versions.json and
// @@paths.key@@ tokens with values from src/data/paths.json.
// Works in prose, inline code, fenced code and link URLs, where <Ver /> cannot be used.
// An unknown key fails the build.
const path = require("path");
const versions = require(path.join(__dirname, "../src/data/versions.json"));
const paths = require(path.join(__dirname, "../src/data/paths.json"));

const TOKEN = /@@([a-z0-9_.]+)@@/g;

function lookup(key) {
  if (key.startsWith("paths.")) {
    const k = key.slice("paths.".length);
    return k.startsWith("_") ? undefined : paths[k];
  }
  return key.startsWith("_") ? undefined : versions[key];
}

function replace(value, file) {
  return value.replace(TOKEN, (_, key) => {
    const found = lookup(key);
    if (found === undefined) {
      throw new Error(
        `Unknown token @@${key}@@ in ${file && file.path ? file.path : "a doc"}`
      );
    }
    return String(found);
  });
}

function walk(node, file) {
  if (typeof node.value === "string" && TOKEN.test(node.value)) {
    TOKEN.lastIndex = 0;
    node.value = replace(node.value, file);
  }
  TOKEN.lastIndex = 0;
  if (typeof node.url === "string" && TOKEN.test(node.url)) {
    TOKEN.lastIndex = 0;
    node.url = replace(node.url, file);
  }
  TOKEN.lastIndex = 0;
  if (Array.isArray(node.children)) {
    node.children.forEach((child) => walk(child, file));
  }
}

module.exports = function remarkVersionTokens() {
  return (tree, file) => walk(tree, file);
};
