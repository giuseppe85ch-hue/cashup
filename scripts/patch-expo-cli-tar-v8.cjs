#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const candidates = [
  path.join(__dirname, '..', 'node_modules', 'expo', 'node_modules', '@expo', 'cli', 'build', 'src', 'utils', 'npm.js'),
  path.join(__dirname, '..', 'node_modules', '@expo', 'cli', 'build', 'src', 'utils', 'npm.js'),
];
const target = candidates.find((file) => fs.existsSync(file));
if (!target) throw new Error('[cashup] Expo CLI npm.js not found.');

let source = fs.readFileSync(target, 'utf8');
if (source.includes('function tarExtractCompat(')) {
  console.log('[cashup] Expo tar v8 adapter already applied.');
  process.exit(0);
}

const call = source.indexOf('tarExtract(');
if (call < 0) throw new Error('[cashup] Expected tarExtract call not found; refusing unsafe build.');
source = source.slice(0, call) + 'tarExtractCompat(' + source.slice(call + 'tarExtract('.length);

const helper = `
function tarExtractCompat(options, files) {
  const { PassThrough, Writable } = require('node:stream');
  const input = new PassThrough();
  const extraction = require('tar').extract({ ...options, input }, files);
  return new Writable({
    write(chunk, encoding, callback) {
      if (input.write(chunk)) callback();
      else input.once('drain', callback);
    },
    final(callback) {
      input.end();
      extraction.then(() => callback(), callback);
    },
  });
}
`;
const insertion = source.indexOf('async function extractNpmTarballAsync');
if (insertion < 0) throw new Error('[cashup] Expo extraction function not found; refusing unsafe build.');
source = source.slice(0, insertion) + helper + source.slice(insertion);
fs.writeFileSync(target, source);
console.log('[cashup] Expo 54 tar v8 stream adapter applied.');
