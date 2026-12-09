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
    } else if (entry.name === 'npm.js' && full.includes('@expo')) out.push(full);
  }
  return out;
}
const files = walk(root);
if (!files.length) throw new Error('[cashup] Expo npm.js not found.');
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const start = source.indexOf('async function extractNpmTarballAsync(stream, props)');
  if (start < 0) continue;
  const end = source.indexOf('\n}', start) + 2;
  console.log('[cashup] Expo extraction function in ' + file + ':\n' + source.slice(start, end));
}
