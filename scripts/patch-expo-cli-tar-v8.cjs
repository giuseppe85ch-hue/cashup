#!/usr/bin/env node
'use strict';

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

let source = fs.readFileSync(target, 'utf8');
if (source.includes('function tarExtractCompat(')) {
  console.log('[cashup] Expo CLI tar v8 compatibility patch already present.');
  process.exit(0);
}

// Expo 54 imports tar.extract under different names depending on the CLI build.
// Replace only its stream-style call with a small adapter backed by tar v8's
// documented { input } API. The adapter preserves pipeline backpressure and
// does not finish until extraction has completed.
const callPattern = /(?:\\(0,\\s*[\\w$]+\\.extract\\)|[\\w$]+\\.extract|tarExtract)\\(\\s*\\{/;
if (!callPattern.test(source)) {
  throw new Error('[cashup] Expo CLI tar extraction call not found; refusing an unpatched build.');
}
source = source.replace(callPattern, 'tarExtractCompat({');

const helper = `
function tarExtractCompat(options, files) {
  const input = new (require('node:stream').PassThrough)();
  const extract = require('tar').extract({ ...options, input }, files);
  const Writable = require('node:stream').Writable;
  return new Writable({
    write(chunk, encoding, callback) {
      if (input.write(chunk)) callback();
      else input.once('drain', callback);
    },
    final(callback) {
      input.end();
      extract.then(() => callback(), callback);
    },
  });
}
`;

const insertionPoint = source.indexOf('async function extractNpmTarballAsync');
if (insertionPoint < 0) {
  throw new Error('[cashup] Expo CLI extraction function not found; refusing an unverified patch.');
}
source = source.slice(0, insertionPoint) + helper + source.slice(insertionPoint);
fs.writeFileSync(target, source);
console.log('[cashup] Applied Expo 54 stream adapter for patched tar v8.');
