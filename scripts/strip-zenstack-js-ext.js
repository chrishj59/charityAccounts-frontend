// scripts/strip-zenstack-js-ext.js
//
// ZenStack's generator emits relative imports with an explicit ".js" suffix
// (e.g. `from "./schema-lite.js"`), which is valid under TS's
// moduleResolution: "bundler" but is not currently resolved correctly by
// Turbopack (see https://github.com/vercel/next.js/issues/82945).
//
// This script strips the trailing ".js" from same-directory relative
// imports in the generated files, which tsc/bundler-mode is happy with and
// which Turbopack resolves correctly. Run this right after `zen generate`.

const fs = require('fs');
const path = require('path');

// Adjust this if your ZenStack output directory differs.
const ZENSTACK_DIR = path.join(__dirname, '..', 'src', 'zenstack');

const IMPORT_JS_EXT_REGEX =
  /((?:from|import)\s*(?:\(?\s*)?["'])(\.\/[^"']+)\.js(["'])/g;

function stripJsExtensions(filePath) {
  const original = fs.readFileSync(filePath, 'utf8');
  const updated = original.replace(IMPORT_JS_EXT_REGEX, '$1$2$3');

  if (updated !== original) {
    fs.writeFileSync(filePath, updated, 'utf8');
    console.log(
      `Fixed relative import extensions in: ${path.relative(process.cwd(), filePath)}`,
    );
  }
}

function run() {
  if (!fs.existsSync(ZENSTACK_DIR)) {
    console.warn(`ZenStack output directory not found at: ${ZENSTACK_DIR}`);
    return;
  }

  const files = fs
    .readdirSync(ZENSTACK_DIR)
    .filter((f) => f.endsWith('.ts'))
    .map((f) => path.join(ZENSTACK_DIR, f));

  files.forEach(stripJsExtensions);
}

run();
