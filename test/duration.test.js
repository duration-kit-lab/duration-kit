import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDuration, formatDuration } from '../src/duration.js';

// spec: DUR-001
test('parses hours and minutes into seconds', () => {
  assert.equal(parseDuration('1h30m'), 5400);
});

// spec: DUR-002
test('parses seconds on their own', () => {
  assert.equal(parseDuration('45s'), 45);
});

// spec: DUR-003
test('rejects units that are out of order', () => {
  assert.throws(() => parseDuration('30m1h'), RangeError);
});

// spec: DUR-004
test('rejects a bare number', () => {
  assert.throws(() => parseDuration('90'), RangeError);
});

// spec: DUR-005
test('formats seconds as hours and minutes', () => {
  assert.equal(formatDuration(5400), '1h30m');
});

// spec: DUR-006
test('leaves out units that are zero', () => {
  assert.equal(formatDuration(3605), '1h5s');
});

// spec: DUR-007
test('formats zero as zero seconds', () => {
  assert.equal(formatDuration(0), '0s');
});

// spec: DUR-008
test('parses a day as 24 hours', () => {
  assert.equal(parseDuration('2d'), 172800);
});

// spec: DUR-009
test('parses days and hours into seconds', () => {
  assert.equal(parseDuration('1d2h'), 93600);
});

// spec: DUR-010
test('rejects days that come after hours', () => {
  assert.throws(() => parseDuration('2h1d'), RangeError);
});

// spec: DUR-011
test('formats seconds as days and hours', () => {
  assert.equal(formatDuration(93600), '1d2h');
});

// spec: DUR-012
test('formats 24 hours as one day', () => {
  assert.equal(formatDuration(86400), '1d');
});

// spec: DUR-013
test('parses upper-case units', () => {
  assert.equal(parseDuration('1H30M'), 5400);
});

// spec: DUR-014
test('parses mixed-case units', () => {
  assert.equal(parseDuration('1h30M'), 5400);
});

// spec: DUR-015
test('parses every unit in upper case', () => {
  assert.equal(parseDuration('1D2H3M4S'), 93784);
});
