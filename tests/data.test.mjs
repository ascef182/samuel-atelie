import test from 'node:test'; import assert from 'node:assert/strict';
import { SHOP, OPTIONS, PRODUCTS, MEDIA } from '../js/data.js';

test('SHOP', () => { assert.equal(SHOP.name, 'Samuel Atelie'); });
test('PRODUCTS válidos e com id único', () => {
  assert.ok(PRODUCTS.length > 0);
  const ids = new Set();
  for (const p of PRODUCTS) {
    assert.ok(typeof p.id === 'string' && p.id && !ids.has(p.id), `id ${p.id}`); ids.add(p.id);
    assert.ok(typeof p.nome === 'string' && p.nome.trim());
    assert.ok(p.preco === null || (typeof p.preco === 'number' && p.preco >= 0));
    assert.ok(p.foto === null || typeof p.foto === 'string');
  }
});
test('OPTIONS não vazias', () => {
  for (const k of ['aromas', 'cores', 'tamanhos']) assert.ok(OPTIONS[k].length >= 1, k);
});
test('MEDIA tem as quatro URLs', () => {
  for (const k of ['video', 'poster', 'sheet', 'plate']) assert.match(MEDIA[k], /^https:\/\//);
});
