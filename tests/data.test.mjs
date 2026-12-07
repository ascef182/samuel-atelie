import test from 'node:test'; import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { SHOP, OPTIONS, PRODUCTS, MEDIA, PREVIEW_COLORS } from '../js/data.js';

test('SHOP', () => { assert.equal(SHOP.name, 'Samuel Ateliê'); });
test('PRODUCTS válidos e com id único', () => {
  assert.ok(PRODUCTS.length > 0);
  const ids = new Set();
  for (const p of PRODUCTS) {
    assert.ok(typeof p.id === 'string' && p.id && !ids.has(p.id), `id ${p.id}`); ids.add(p.id);
    assert.ok(typeof p.nome === 'string' && p.nome.trim());
    assert.ok(p.preco === null || (typeof p.preco === 'number' && p.preco >= 0));
    assert.ok(p.foto === null || (typeof p.foto === 'string' && existsSync(p.foto)), `foto ${p.id}`);
    if (p.tipo === 'resina') assert.ok(['redonda', 'retangular'].includes(p.forma), `forma ${p.id}`);
    assert.ok(typeof p.cta === 'string' && p.cta.trim(), `cta ${p.id}`);
    assert.equal(typeof p.aPartirDe, 'boolean');
    assert.ok(p.tipo === null || p.tipo in OPTIONS, `tipo ${p.id}`);
  }
});
test('OPTIONS por tipo, com grupos válidos', () => {
  for (const tipo of ['vela', 'resina']) {
    const keys = new Set();
    for (const g of OPTIONS[tipo]) {
      assert.ok(g.key && !keys.has(g.key) && g.label && g.values.length >= 1, `${tipo}.${g.key}`); keys.add(g.key);
    }
    assert.ok(keys.has('cor') && keys.has('tamanho'), tipo);
  }
});
test('toda cor tem tom na prévia', () => {
  for (const tipo in OPTIONS) for (const c of OPTIONS[tipo].find(g => g.key === 'cor').values)
    assert.match(PREVIEW_COLORS[c] ?? '', /^#[0-9a-f]{6}$/i, c);
});
test('MEDIA: um campo por lugar', () => {
  assert.ok(MEDIA.heroVideo === null || /^(https:\/\/|assets\/)/.test(MEDIA.heroVideo));
  const slot = (v) => typeof v === 'string' ? v : v && typeof v.src === 'string' && v.src;
  for (const k of ['heroFoto', 'cartao1', 'cartao2', 'cartao3', 'painelGrande', 'painelPequeno'])
    assert.ok(slot(MEDIA[k]), k);
});
