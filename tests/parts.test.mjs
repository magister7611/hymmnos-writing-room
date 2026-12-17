import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parts, standardEntries, searchEntries, classLabels } from '../src/engine/catalog.js';

test('every standard entry is selectable in its part of speech, including mixed classes', () => {
  const covered = new Set();
  for (const [part, label] of parts) {
    if (part === 'all') continue;
    const entries = searchEntries('', {scope:'standard', part});
    assert.ok(entries.length, label);
    const expected = standardEntries.filter(e => classLabels[e.classId].split('·').some(name => name.split(' ')[0] === label));
    assert.deepEqual(new Set(entries), new Set(expected), label);
    entries.forEach(e => covered.add(e));
  }
  assert.deepEqual(covered, new Set(standardEntries));
});
