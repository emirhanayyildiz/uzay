'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const html = fs.readFileSync(path.join(__dirname, '..', 'uzay.html'), 'utf8');

test('high score loading validates saved data and tolerates storage errors', () => {
  assert.match(html, /function loadBestScore\(\)[\s\S]*?Number\.isSafeInteger\(value\)[\s\S]*?catch\s*\{\s*return 0/);
  assert.match(html, /function saveBestScore\(value\)[\s\S]*?localStorage\.setItem\("astronova_best", String\(value\)\)[\s\S]*?catch/);
  assert.match(html, /let bestScore = loadBestScore\(\)/);
  assert.doesNotMatch(html, /localStorage\.setItem\("astronova_best", bestScore\)/);
});
