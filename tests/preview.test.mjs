import test from 'node:test'; import assert from 'node:assert/strict';
import { wrapLines } from '../js/preview.js';

test('wrapLines quebra por palavra', () => {
  assert.deepEqual(wrapLines('Cássia e Marcelo 12.12.96', 12, 3), ['Cássia e', 'Marcelo', '12.12.96']);
  assert.deepEqual(wrapLines('  Ana  ', 12, 3), ['Ana']);
  assert.deepEqual(wrapLines('', 12, 3), []);
});
test('wrapLines respeita quebras de linha digitadas', () => {
  assert.deepEqual(wrapLines('Para\nvocê', 12, 3), ['Para', 'você']);
});
test('wrapLines corta palavra longa e excesso com reticências', () => {
  assert.deepEqual(wrapLines('Supercalifragilístico', 8, 3), ['Supercal', 'ifragilí', 'stico']);
  const out = wrapLines('um dois três quatro cinco seis sete oito', 8, 2);
  assert.equal(out.length, 2);
  assert.ok(out[1].endsWith('…'));
});
