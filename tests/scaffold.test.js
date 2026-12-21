import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

test('scaffold includes Gerald canvas and crime form', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /id='geraldCanvas'/);
  assert.match(html, /id='crimeForm'/);
  assert.match(html, /id='crimeInput'/);
  assert.match(html, /<button type='submit'>/);
  assert.match(html, /class='crime-card'/);
});

test('main module draws Gerald on canvas', () => {
  const main = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
  assert.match(main, /getElementById\('geraldCanvas'\)/);
  assert.match(main, /drawGerald/);
});
