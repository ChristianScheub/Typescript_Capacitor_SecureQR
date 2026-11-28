#!/usr/bin/env node

/**
 * CI helper: decode a base64-encoded file from a GitHub secret.
 *
 * Usage: node scripts/ciDecodeSecret.js <ENV_VAR_NAME> <output-file> <der|pem>
 *
 *   der  binary ASN.1/DER content, e.g. .p12 certificate, .mobileprovision profile
 *   pem  text content with a "-----BEGIN" header, e.g. App Store Connect .p8 key
 *
 * Secrets pasted into GitHub sometimes contain characters that strict base64
 * decoders reject: surrounding quotes, literal "\n" sequences, line breaks,
 * the "%" end-of-line marker zsh prints when copying output without a trailing
 * newline, URL-safe alphabet or missing padding. Older OpenSSL versions ignored
 * some of these; newer ones produce garbage (e.g. "Unknown format in import").
 *
 * This script normalizes those cases, logs only metadata (never secret content)
 * and verifies the decoded result has the expected format.
 */

import { writeFileSync } from 'node:fs';

const BASE64_CHAR = /[A-Za-z0-9+/=]/;
const DER_SEQUENCE_TAG = 0x30;
const PEM_HEADER = '-----BEGIN';

const [envName, outputPath, expected] = process.argv.slice(2);

function fail(message) {
  console.error(`::error::${envName ?? 'secret'}: ${message}`);
  console.error('Expected format: base64 of the file, e.g. output of base64 -i <file> | tr -d "\\n"');
  process.exit(1);
}

if (!envName || !outputPath || !['der', 'pem'].includes(expected)) {
  fail('Usage: node scripts/ciDecodeSecret.js <ENV_VAR_NAME> <output-file> <der|pem>');
}

const raw = process.env[envName] ?? '';
if (raw.length === 0) {
  fail('is empty (secret missing or not passed to the step via env).');
}

// Metadata only: which non-base64 characters occur and how often (as code points).
const unexpected = {};
for (const ch of raw) {
  if (!BASE64_CHAR.test(ch)) {
    const key = `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`;
    unexpected[key] = (unexpected[key] ?? 0) + 1;
  }
}
console.log(`${envName}: length ${raw.length}, non-base64 characters: ${JSON.stringify(unexpected)}`);

if (raw.includes(PEM_HEADER)) {
  fail('contains a PEM header. It must be the base64 of the file, not the file content itself.');
}

const cleaned = raw
  .trim()
  .replace(/%$/, '')               // zsh "missing newline" marker copied from the terminal
  .replace(/^["']|["']$/g, '')     // surrounding quotes
  .replace(/\\[nrt]/g, '')          // literal escape sequences like "\n"
  .replace(/\s+/g, '');             // real whitespace / line breaks

// Node's decoder also accepts the URL-safe alphabet and missing padding.
const decoded = Buffer.from(cleaned, 'base64');
console.log(`${envName}: decoded ${decoded.length} bytes`);

const looksValid = expected === 'der'
  ? decoded.length > 0 && decoded[0] === DER_SEQUENCE_TAG
  : decoded.toString('utf8').includes(PEM_HEADER);
if (!looksValid) {
  fail(`decoded data is not ${expected === 'der' ? 'DER (binary ASN.1)' : 'a PEM file'}.`);
}

writeFileSync(outputPath, decoded, { mode: 0o600 });
