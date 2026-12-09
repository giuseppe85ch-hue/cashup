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
console.log('[cashup] Expo npm implementation candidates:', files);
for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const hits = [];
  for (let i = 0; i < lines.length; i++) {
    if (/tar|extract|pipeline/i.test(lines[i])) {
      hits.push((i + 1) + ': ' + lines.slice(Math.max(0, i - 2), Math.min(lines.length, i + 3)).join('\n'));
    }
  }
  if (hits.length) console.log('[cashup] ' + file + '\n' + hits.join('\n---\n'));
}
