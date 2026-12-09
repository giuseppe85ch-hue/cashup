#!/usr/bin/env node
'use strict';

// Expo SDK 54's CLI uses the node-tar v7 Node stream API.
// CASHUP pins patched node-tar v8, whose API accepts the archive as
// the `input` option and returns a Promise. Bridge the two APIs safely.
const fs = require('node:fs');
const path = require('node:path');

const candidates = [
  path.join(__dirname, '..', 'node_modules', 'expo', 'node_modules', '@expo', 'cli', 'build', 'src', 'utils', 'npm.js'),
  path.join(__dirname, '..', 'node_modules', '@expo', 'cli', 'build', 'src', 'utils', 'npm.js'),
];
const target = candidates.find((file) => fs.existsSync(file));
if (!target) {
  console.log('[cashup] Expo CLI tar compatibility patch skipped: CLI file not found.');
  process.exit(0);
}

const source = fs.readFileSync(target, 'utf8');
if (source.includes('input: transformStream') && source.includes('tarExtract')) {
  console.log('[cashup] Expo CLI tar v8 compatibility patch already present.');
  process.exit(0);
}

const pattern = /await\\s+pipeline\\(\\s*stream\\s*,\\s*transformStream\\s*,\\s*tarExtract\\(\\s*(\\{[\\s\\S]*?\\})\\s*,\\s*fileList\\s*\\)\\s*\\)\\s*;/;
if (!pattern.test(source)) {
  throw new Error('[cashup] Unsupported Expo CLI npm.js layout; refusing to continue with an unpatched tar v8 integration.');
}

const patched = source.replace(
  pattern,
  'const extraction = tarExtract({ ...$1, input: transformStream }, fileList);\\n  await Promise.all([pipeline(stream, transformStream), extraction]);'
);
fs.writeFileSync(target, patched);
console.log('[cashup] Patched Expo SDK 54 tar v7 stream call for secure tar v8 input API.');
