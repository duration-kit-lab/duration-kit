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
