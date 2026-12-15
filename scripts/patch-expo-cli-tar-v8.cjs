#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..', 'node_modules');

function walk(dir, depth = 0) {
  if (depth > 8) return [];
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '.bin') out = out.concat(walk(full, depth + 1));
    } else if (entry.name === 'npm.js' && full.includes('@expo')) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(root);
if (!files.length) throw new Error('[cashup] Expo npm.js not found.');

let patched = 0;
let alreadyPatched = 0;

for (const file of files) {
  let source = fs.readFileSync(file, 'utf8');
  const start = source.indexOf('async function extractNpmTarballAsync(stream, props)');
  if (start < 0) continue;

  const end = source.indexOf('\n}', start);
  if (end < 0) throw new Error('[cashup] Could not locate end of Expo extraction function in ' + file);

  const fn = source.slice(start, end + 2);
  if (fn.includes('input: stream.pipe(transformStream)')) {
    alreadyPatched++;
    continue;
  }

  const oldCall = /await pipeline\(stream,\s*transformStream,\s*\(0, _tar\(\)\.extract\)\(\{([\s\S]*?)\},\s*fileList\)\);/;
  const match = fn.match(oldCall);
  if (!match) {
    throw new Error('[cashup] Expo tar v7 extraction call not found in ' + file + '. Refusing to continue with an unpatched tar v8 incompatibility.');
  }

  const newCall = 'await (0, _tar().extract)({\n        input: stream.pipe(transformStream),' + match[1] + '\n    }, fileList);';
  const patchedFn = fn.replace(oldCall, newCall);
  if (patchedFn === fn || !patchedFn.includes('input: stream.pipe(transformStream)')) {
    throw new Error('[cashup] Expo tar v8 patch verification failed in ' + file);
  }

  source = source.slice(0, start) + patchedFn + source.slice(end + 2);
  fs.writeFileSync(file, source);
  patched++;
}

if (patched + alreadyPatched === 0) {
  throw new Error('[cashup] Expo extraction function was not found; no compatibility patch applied.');
}
if (patched === 0 && alreadyPatched > 0) {
  console.log('[cashup] Expo tar v8 compatibility patch already present.');
} else {
  console.log('[cashup] Applied and verified Expo tar v8 input-stream compatibility patch to ' + patched + ' file(s).');
}
