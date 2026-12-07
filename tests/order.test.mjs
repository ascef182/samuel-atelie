import test from 'node:test'; import assert from 'node:assert/strict';
import { formatPrice, normalizePhone, buildOrderMessage, buildWhatsAppUrl, MAX_MENSAGEM } from '../js/order.js';

test('formatPrice', () => {
  assert.equal(formatPrice(89), 'R$ 89,00');
  assert.equal(formatPrice(1250.5), 'R$ 1.250,50');
  assert.equal(formatPrice(null), 'Sob consulta');
  assert.equal(formatPrice(undefined), 'Sob consulta');
});
test('normalizePhone', () => {
  assert.equal(normalizePhone('+55 (11) 98765-4321'), '5511987654321');
  assert.equal(normalizePhone('11 98765-4321'), '5511987654321');
  assert.equal(normalizePhone(''), '');
  assert.equal(normalizePhone('123'), '');
});
test('normalizePhone remove zeros de prefixo', () => {
  assert.equal(normalizePhone('011 98765-4321'), '5511987654321');
  assert.equal(normalizePhone('0055 11 98765-4321'), '5511987654321');
});
test('buildOrderMessage com e sem mensagem', () => {
  const base = { produto: 'Vela Âmbar', escolhas: [['Aroma', 'Baunilha'], ['Cor', 'Âmbar'], ['Tamanho', 'Média']] };
  assert.equal(buildOrderMessage(base),
    'Olá! Quero encomendar uma peça da Samuel Ateliê.\n\nModelo: Vela Âmbar\nAroma: Baunilha\nCor: Âmbar\nTamanho: Média');
  assert.equal(buildOrderMessage({ ...base, mensagem: '  Para você ✨  ' }).split('\n').at(-1), 'Mensagem na peça: "Para você ✨"');
  assert.equal(buildOrderMessage({ ...base, mensagem: '   ' }).includes('Mensagem'), false);
  assert.equal(buildOrderMessage({ ...base, mensagem: 'x'.repeat(300) }).split('"')[1].length, MAX_MENSAGEM);
});
test('buildWhatsAppUrl', () => {
  const text = 'Olá & #1\nção ✨';
  const url = buildWhatsAppUrl('+55 11 98765-4321', text);
  assert.ok(url.startsWith('https://wa.me/5511987654321?text='));
  assert.equal(new URL(url).searchParams.get('text'), text);
  assert.equal(buildWhatsAppUrl('', text), null);
});

test('formatPrice com "a partir de"', () => {
  assert.equal(formatPrice(89, { aPartirDe: true }), 'A partir de R$\u00a089,00');
  assert.equal(formatPrice(null, { aPartirDe: true }), 'Sob consulta');
});
test('buildOrderMessage omite campos vazios', () => {
  assert.equal(buildOrderMessage({ produto: 'Kit', escolhas: [['Aroma', 'Lavanda'], ['Cor', ''], ['Tamanho', 'Média']] }),
    'Olá! Quero encomendar uma peça da Samuel Ateliê.\n\nModelo: Kit\nAroma: Lavanda\nTamanho: Média');
});
test('buildOrderMessage de peça em resina', () => {
  assert.equal(buildOrderMessage({ produto: 'Bandeja', escolhas: [['Cor da resina', 'Rosé'], ['Folha de ouro', 'Com folha de ouro']], mensagem: 'Ana & Léo' }),
    'Olá! Quero encomendar uma peça da Samuel Ateliê.\n\nModelo: Bandeja\nCor da resina: Rosé\nFolha de ouro: Com folha de ouro\nMensagem na peça: "Ana & Léo"');
});
test('buildOrderMessage de peça não personalizável', () => {
  assert.equal(buildOrderMessage({ produto: 'Peças artesanais', mensagem: ' Um vaso azul ' }),
    'Olá! Tenho interesse em: Peças artesanais.\n\nO que imaginei: "Um vaso azul"');
  assert.equal(buildOrderMessage({ produto: 'Peças artesanais' }), 'Olá! Tenho interesse em: Peças artesanais.');
});
