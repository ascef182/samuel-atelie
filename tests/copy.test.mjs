import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const html = existsSync('index.html') ? readFileSync('index.html', 'utf8') : '';
const visible = html
  .replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');
const jsText = readdirSync('js').filter(f => f.endsWith('.js'))
  .map(f => readFileSync(`js/${f}`, 'utf8').replace(/https?:\/\/[^\s'"`)]+/g, '')).join('\n');

test('estrutura e marca', () => {
  for (const s of ['lang="pt-BR"', 'Samuel Ateliê', 'SAMUEL ATELIÊ', 'id="modelos"', 'id="personalizar"', 'id="contato"',
    'Feito à mão. Feito para fazer parte.', 'Pequenos detalhes, grandes significados.', 'Do seu jeito, em cada detalhe.',
    'Tem momentos que merecem um detalhe especial.', 'Mais do que objetos.', 'FEITOS PARA <b>VOCÊ</b>',
    'Peças artesanais, velas e detalhes personalizados','Arte de fazer dos detalhes algo especial.', 'Todos os direitos reservados.'])
    assert.ok(html.includes(s), s);
});
test('sem marca antiga nem memória', () => {
  const re = /lumen|wick|1872|memória/i;
  assert.doesNotMatch(visible, re);
  assert.doesNotMatch(jsText, re);
});
test('marca sempre com acento', () => {
  assert.doesNotMatch(visible, /atelie(?!ê)/i);
  assert.doesNotMatch(jsText, /Samuel Atelie(?!ê)/);
});
test('sem palavras sem acento', () => {
  assert.doesNotMatch(visible, /\b(nao|historia|personalizacao|voce|peca|pecas|maos?)\b/i);
});
