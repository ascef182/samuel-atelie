import test from 'node:test'; import assert from 'node:assert/strict';
import { SHOP, OPTIONS, PRODUCTS, MEDIA } from '../js/data.js';

test('SHOP', () => { assert.equal(SHOP.name, 'Samuel Ateliê'); });
test('PRODUCTS válidos e com id único', () => {
  assert.ok(PRODUCTS.length > 0);
  const ids = new Set();
  for (const p of PRODUCTS) {
    assert.ok(typeof p.id === 'string' && p.id && !ids.has(p.id), `id ${p.id}`); ids.add(p.id);
    assert.ok(typeof p.nome === 'string' && p.nome.trim());
    assert.ok(p.preco === null || (typeof p.preco === 'number' && p.preco >= 0));
    assert.ok(p.foto === null || typeof p.foto === 'string');
    assert.ok(typeof p.cta === 'string' && p.cta.trim(), `cta ${p.id}`);
    assert.equal(typeof p.aPartirDe, 'boolean');
    assert.equal(typeof p.personalizavel, 'boolean');
  }
});
test('OPTIONS não vazias', () => {
  for (const k of ['aromas', 'cores', 'tamanhos']) assert.ok(OPTIONS[k].length >= 1, k);
});
test('MEDIA: um campo por lugar', () => {
  assert.ok(MEDIA.heroVideo === null || /^(https:\/\/|assets\/)/.test(MEDIA.heroVideo));
  const slot = (v) => typeof v === 'string' ? v : v && typeof v.src === 'string' && v.src;
  for (const k of ['heroFoto', 'cartao1', 'cartao2', 'cartao3', 'painelGrande', 'painelPequeno'])
    assert.ok(slot(MEDIA[k]), k);
});
