# Samuel Atelie: site, plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site de uma página da Samuel Atelie, com abertura animada, história, vitrine de modelos e pedido personalizado enviado pelo WhatsApp.

**Architecture:** HTML, CSS e JS estáticos com módulos ES, sem build. A animação do original (Lumen & Wick) vira um palco `sticky` dentro de um bloco alto. Depois dele vêm as seções normais: Modelos, Personalização (diálogo) e Rodapé. A lógica pura (preço, telefone, mensagem do pedido) fica em `js/order.js`, testada com `node --test`. A parte visual é verificada com Playwright.

**Tech Stack:** HTML, CSS, JS (ES modules), Lenis 1.1.13 (unpkg), Node 22 `node:test`, `python3 -m http.server` e Playwright MCP para conferir no navegador.

**Spec:** `docs/superpowers/specs/2026-12-07-samuel-atelie-design.md`. A referência de animação é o texto "Lumen & Wick" colado na conversa (seções 3 a 8), copiado para `docs/reference-lumen-wick.md` na Task 1.

## Global Constraints

- Todo texto visível em português do Brasil, com acentos corretos; `<html lang="pt-BR">`.
- Nome da marca em todo lugar: `Samuel Atelie` (a grafia "Ateliê" ainda não foi confirmada; o nome fica só em `SHOP.name` e no HTML, para trocar fácil).
- Nunca usar no texto do site: "Lumen", "Wick", "1872". As URLs de mídia do original (cloudfront.net, higgs.ai) são permitidas como provisórias, só em `js/data.js` e `index.html`.
- Nada sobre a memória do Samuel (decisão de 2026-12-07).
- Mesmo design do original: medidas, cores, fontes, animação e mídia idênticas; muda só a marca e os textos.
- Cores: creme `#f3e7d5`, âmbar `#e3a04a`, tinta `#1a140c`, palco `#181616`, palco2 `#2a2723`, cartão escuro `#221d18`, placeholder `#2a2320`.
- Fontes self-hosted em `assets/fonts/`: Inter variável, Libre Caslon Text 400, Fraunces 300 (URLs latin woff2 da referência), `font-display:block`.
- Unidade `--u`: paisagem `min(100vw/1440, 100vh/900)`, retrato `@media (max-aspect-ratio:1/1)` `min(100vw/390, 100vh/844)`. Texto pequeno ≥ 11px, alvos de toque ≥ 24px.
- Sem dados guardados pelo site; sem carrinho nem pagamento.
- Produto com `foto: null` aparece como bloco `#2a2320` com o rótulo "foto provisória".

## Review Focus

1. **Número de WhatsApp ainda vazio ou digitado com `+55 (11) 9...`:** o botão de pedido não pode abrir um link quebrado; sem número, fica desativado com o aviso "WhatsApp em breve"; com número formatado, os dígitos são normalizados. (Task 1 e Task 4)
2. **Mensagem com acentos, `&`, `#`, emoji e quebra de linha:** chega intacta ao WhatsApp. (Task 1)
3. **Clique em "MODELOS" ou "DESCOBRIR" durante a abertura, ou página aberta já em `#modelos`:** a abertura termina na hora e a página vai à seção, sem travar a rolagem. (Task 3)
4. **Girar o celular ou redimensionar no meio da rolagem animada:** as posições são medidas de novo e nada fica fora da tela. (Task 3)
5. **Modelo sem preço ou sem foto:** mostra "Sob consulta" e o placeholder, sem `null`, `undefined` ou imagem quebrada. (Task 1 e Task 4)

---

## Estrutura de arquivos

```
samuel-atelie/
  index.html            marcação de todas as seções
  css/site.css          tokens, palco, seções, retrato, movimento reduzido
  js/data.js            SHOP, OPTIONS, PRODUCTS (a irmã edita só este)
  js/order.js           funções puras: preço, telefone, mensagem, URL
  js/stage.js           abertura + animação ligada à rolagem (Lenis)
  js/catalog.js         renderiza Modelos e o diálogo de personalização
  js/main.js            junta tudo e liga a navegação
  assets/fonts/*.woff2
  tests/order.test.mjs  tests/data.test.mjs  tests/copy.test.mjs
  package.json          {"type":"module","scripts":{"test":"node --test tests/"}}
```

---

### Task 1: Projeto, dados e lógica do pedido

**Files:**
- Create: `package.json`, `.gitignore`, `js/data.js`, `js/order.js`, `tests/order.test.mjs`, `tests/data.test.mjs`, `docs/reference-lumen-wick.md`

**Interfaces:**
- Produces:
  - `js/data.js`: `export const SHOP = { name: 'Samuel Atelie', whatsapp: '', instagram: '', prazo: '' }`; `export const OPTIONS = { aromas: string[], cores: string[], tamanhos: string[] }`; `export const PRODUCTS: Array<{ id: string, nome: string, descricao: string, preco: number|null, foto: string|null }>`; `export const MEDIA = { video, poster, sheet, plate }` (URLs da referência)
  - `js/order.js`: `formatPrice(preco: number|null): string`, `normalizePhone(raw: string): string`, `buildOrderMessage(o: {produto: string, aroma: string, cor: string, tamanho: string, mensagem?: string}): string`, `buildWhatsAppUrl(phone: string, text: string): string|null`, `export const MAX_MENSAGEM = 120`

- [ ] **Step 1:** `git init` em `/Users/pam/samuel-atelie`, criar `package.json` e `.gitignore` (`node_modules/`, `.DS_Store`). Salvar o texto de referência colado na conversa em `docs/reference-lumen-wick.md` (é a fonte das medidas da Task 3).

- [ ] **Step 2: Escrever os testes que falham**, em `tests/order.test.mjs`:

```js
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
  assert.equal(normalizePhone('11 98765-4321'), '5511987654321');   // 10–11 dígitos ganham 55
  assert.equal(normalizePhone(''), '');
  assert.equal(normalizePhone('123'), '');                         // curto demais
});
test('buildOrderMessage com e sem mensagem', () => {
  const base = { produto: 'Vela Âmbar', aroma: 'Baunilha', cor: 'Âmbar', tamanho: 'Média' };
  assert.equal(buildOrderMessage(base),
    'Olá! Quero encomendar uma peça da Samuel Atelie.\n\nModelo: Vela Âmbar\nAroma: Baunilha\nCor: Âmbar\nTamanho: Média');
  assert.equal(buildOrderMessage({ ...base, mensagem: '  Para você ✨  ' }).split('\n').at(-1), 'Mensagem na peça: "Para você ✨"');
  assert.equal(buildOrderMessage({ ...base, mensagem: '   ' }).includes('Mensagem'), false);
  assert.equal(buildOrderMessage({ ...base, mensagem: 'x'.repeat(300) }).split('"')[1].length, MAX_MENSAGEM);
});
test('buildWhatsAppUrl', () => {
  const text = 'Olá & #1\nção ✨';
  const url = buildWhatsAppUrl('+55 11 98765-4321', text);
  assert.ok(url.startsWith('https://wa.me/5511987654321?text='));
  assert.equal(decodeURIComponent(new URL(url).searchParams.get('text') ?? ''), text); // ida e volta
  assert.equal(buildWhatsAppUrl('', text), null);
});
```

E em `tests/data.test.mjs`: cada produto tem `id` único não vazio, `nome` não vazio, `preco` número ≥ 0 ou `null`, `foto` string ou `null`; `OPTIONS.aromas`, `cores` e `tamanhos` têm ao menos 1 item cada; `SHOP.name === 'Samuel Atelie'`.

- [ ] **Step 3:** `npm test`. Esperado: FAIL (módulos inexistentes).

- [ ] **Step 4: Implementar `js/order.js` e `js/data.js`.** `formatPrice` usa `Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL'})`. Na mensagem, o texto é cortado com `.trim().slice(0, MAX_MENSAGEM)`, e a linha aparece só se sobrar texto. A URL usa `encodeURIComponent`. Dados provisórios: 4 produtos com `foto: null`, nomes "Modelo provisório 1" a "4", `preco: null` em um deles. Opções provisórias: aromas `['Sem aroma','Baunilha','Lavanda','Algodão']`, cores `['Âmbar','Creme','Branco']`, tamanhos `['Pequena','Média','Grande']`. Cada array ganha o comentário `// PROVISÓRIO: trocar pelos dados reais`.

- [ ] **Step 5:** `npm test`. Esperado: todos PASS.

- [ ] **Step 6: Commit** `feat: dados e mensagem de pedido pelo WhatsApp`

---

### Task 2: Base visual, fontes e textos

**Files:**
- Create: `index.html`, `css/site.css`, `assets/fonts/inter.woff2`, `assets/fonts/libre-caslon-text.woff2`, `assets/fonts/fraunces-300.woff2`, `tests/copy.test.mjs`

**Interfaces:**
- Produces: a marcação com estes ids e classes, usados nas Tasks 3 e 4: `#nav` (`.logo`, `.nav-links a[href="#historia"|"#modelos"|"#contato"]`, `.menu-btn`), `#stage-track` > `#stage` (`.glow`, `.caption`, `.vid` > `.hero-media`, `.hero-note`, `.award`, `.photo-card`, `.title-block`, `.title-slot-hero`, `.title-slot-loader`, `.hero-discover`, `.explore`, `#panel` com seus slots), `#modelos` > `.models-grid`, `dialog#personalizar`, `footer#contato`. Variáveis CSS `--ct --cr --cb --cl --cr0 --navc`.

- [ ] **Step 1: Teste que falha**, em `tests/copy.test.mjs`: lê `index.html` e todos os arquivos de `js/` e `css/` e verifica que
  - o HTML contém `lang="pt-BR"`, `Samuel Atelie`, `id="modelos"`, `id="personalizar"`, `id="contato"`;
  - o texto visível do HTML e os textos de `js/` não contêm `/lumen|wick|1872|memória|em memória/i` (URLs de mídia não contam);
  - nenhuma palavra sem acento aparece onde deveria ter: `/\b(nao|historia|personalizacao|voce|peca|pecas|consulta-se)\b/i` não casa no texto visível do HTML (com tags removidas).

- [ ] **Step 2:** `npm test`. Esperado: FAIL em copy.test.

- [ ] **Step 3:** Baixar as três fontes das URLs gstatic da referência (seção 2) com `curl -fL` para `assets/fonts/` e conferir que cada arquivo começa com a assinatura `wOF2`.

- [ ] **Step 4: Escrever `index.html` e o `css/site.css` base** (tokens, `@font-face`, `--u`, nav, seções Modelos e Rodapé sem animação, retrato). Textos fixos:
  - Nav: logo `SAMUEL ATELIE` com um sinal de chama SVG de 10u antes; links `NOSSA HISTÓRIA` (#historia), `MODELOS` (#modelos), `CONTATO` (#contato).
  - Abertura, legenda: `Onde o amor vira luz.`
  - Título: h1 `SAMUEL` (Inter 100) e, abaixo, `ATELIE` (Inter 500, 15u, letter-spacing .32em). O h1 usa 96u em paisagem e 64u em retrato, porque é mais largo que "LUMEN". Parágrafo: `Velas e peças feitas à mão, uma a uma, para iluminar a sua casa com afeto.`
  - Nota do hero: `Peças personalizadas, feitas com afeto` + pílula `FEITO À MÃO`. Abaixo: `Cada vela leva um nome, / uma lembrança, um pedido.`
  - Cartão de selo: louros mantidos; centro `VELAS` (amber) sobre `únicas` (Libre Caslon 36u); título `A arte de acender afeto`; texto `Feitas à mão. Personalizadas. / Para iluminar a sua casa.`
  - `DESCOBRIR →` aponta para `#modelos`; `EXPLORAR` no rodapé do hero.
  - Painel: título `NOSSA ` (100) + `LUZ` (600); texto `Cada peça começa com uma história. A sua escolha de aroma, cor e mensagem vira um objeto feito à mão, para acender nos dias comuns e nos especiais.`; cartão escuro: `Como nasce / cada peça?` + `Moldamos, perfumamos e finalizamos tudo à mão, no nosso ateliê, para que cada vela chegue única.` + `Ver modelos →` (#modelos). O painel recebe `id="historia"`.
  - Modelos: título `MODELOS`, subtítulo `Escolha um modelo e personalize do seu jeito.`
  - Rodapé: `Fale com a gente` + botão WhatsApp, Instagram, `Cuidados com a vela` (lista: `Acenda por até 3 horas seguidas.`, `Apare o pavio em 5 mm antes de acender.`, `Nunca deixe a chama sem supervisão, longe de crianças e animais.`), `Prazo de produção:` + `SHOP.prazo` ou `a combinar`.

- [ ] **Step 5:** `npm test`. Esperado: PASS.

- [ ] **Step 6:** `python3 -m http.server 4173` em segundo plano. No Playwright, abrir `http://localhost:4173` e tirar uma captura de tela em 1440×900: fontes carregadas (`document.fonts.check('300 16px Fraunces')` é `true`), textos com acento e sem quadrados de glifo faltando.

- [ ] **Step 7: Commit** `feat: estrutura, fontes e textos da Samuel Atelie`

---

### Task 3: Abertura e animação de rolagem

**Files:**
- Create: `js/stage.js`
- Modify: `css/site.css` (palco, painel, slots, retrato, movimento reduzido), `index.html` (script do Lenis 1.1.13 do unpkg)

**Interfaces:**
- Consumes: a marcação e as variáveis da Task 2.
- Produces: `export function initStage({ reducedMotion: boolean }): { lenis: Lenis|null, finishIntro(): void, scrollTo(target: string): void }`. `scrollTo` chama `finishIntro()` e depois `lenis.scrollTo(target)`, ou `element.scrollIntoView()` sem Lenis.

- [ ] **Step 1: Portar as seções 4 a 8 de `docs/reference-lumen-wick.md`**, com estas diferenças, que são as decisões deste plano:
  - **Palco sticky:** `#stage-track` tem altura `100vh + 0.91 × 100vh` (definida pelo JS a partir de `innerHeight`), e `#stage` fica `position:sticky; top:0; height:100vh`. O "s" da referência vira `min(lenis.scroll, 0.91 H)`. `#nav` sai do palco e vira `position:fixed; z-index:40`; quando `scroll > 0.91 H`, `--navc` vai para a cor tinta e o nav ganha fundo creme `rgba(243,231,213,.92)`.
  - **Mídia igual ao original (provisória):** vídeo, pôster, folha de fotos e foto do produto com as URLs da referência, guardadas em `MEDIA` em `js/data.js`. Abertura, cartão de fotos e blocos do painel exatamente como na referência.
- [ ] **Step 2: Atalhos de navegação.** Cliques em `a[href^="#"]` usam `scrollTo`. Se a página abrir com `location.hash` igual a `#modelos` ou `#contato`, `finishIntro()` roda antes da primeira pintura da animação e a página rola até lá. `finishIntro()` leva todos os valores da abertura ao estado final, liga o Lenis e é idempotente.
- [ ] **Step 3: Redimensionar.** No `resize` e no `orientationchange`, com `requestAnimationFrame` para não repetir, medir de novo os slots, o bloco da abertura, o deslocamento do título e a altura do `#stage-track`.
- [ ] **Step 4: Verificar no Playwright** em 1440×900, 768×1024 e 390×844. Para cada tamanho, capturas em: t = 0,3 s (abertura), t = 2 s (hero), `scrollTo(0.375 H)` (painel parcial), `scrollTo(0.91 H)` (grade) e de volta a 0 (tudo restaurado). Esperado: nada fora da tela, sem sobreposições, o "SAMUEL" inteiro visível e o console sem erros.
- [ ] **Step 5: Review Focus 3 e 4 no Playwright.** (a) Abrir `/#modelos`: em até 500 ms, `#modelos` está no topo da tela e a rolagem responde. (b) Em t = 0,8 s, clicar em `MODELOS`: a página chega a `#modelos`. (c) Rolar até 0,6 H, mudar de 1440×900 para 390×844: captura sem nada fora da tela.
- [ ] **Step 6: Movimento reduzido.** Com `browser_emulate_media` `reducedMotion: 'reduce'`: sem abertura, sem Lenis, a rolagem nativa move o mesmo layout, nenhuma animação nem transição CSS. Captura em 390×844.
- [ ] **Step 7: Commit** `feat: abertura e animação de rolagem`

---

### Task 4: Vitrine de modelos e pedido

**Files:**
- Create: `js/catalog.js`, `js/main.js`
- Modify: `css/site.css` (grade, cartões, diálogo), `index.html` (`<script type="module" src="js/main.js">`)

**Interfaces:**
- Consumes: `PRODUCTS`, `OPTIONS` e `SHOP` (Task 1), as funções de `order.js` (Task 1) e `initStage` (Task 3).
- Produces: `renderModels(container: HTMLElement, products, onSelect: (p) => void): void`; `openCustomizer(dialog: HTMLDialogElement, product, options, shop): void`.

- [ ] **Step 1: `renderModels`.** Um `<button class="model-card">` por produto, com foto (`<img loading="lazy" alt="{nome}">`) ou placeholder, nome, preço vindo de `formatPrice` e `Personalizar →`. Grade: 3 colunas em paisagem, 2 em 768 px e 1 em retrato estreito (`minmax(260px,1fr)` com `auto-fill`). Usar `textContent` em tudo, nunca `innerHTML` com os dados.
- [ ] **Step 2: `openCustomizer`.** Usa `dialog.showModal()`. Mostra o nome do modelo, três grupos de rádio (aroma, cor, tamanho, com o primeiro marcado), `<textarea maxlength="120">` "Mensagem na peça (opcional)" com contador `0/120` e o botão `Enviar pedido pelo WhatsApp`. O botão é um `<a target="_blank" rel="noopener">` com `href` refeito a cada mudança via `buildWhatsAppUrl(SHOP.whatsapp, buildOrderMessage(...))`. Se a URL for `null`, o link recebe `aria-disabled="true"`, não tem `href` e mostra `WhatsApp em breve`. Fecha com Esc, com o botão `×` (alvo ≥ 24 px) e com clique no fundo. O foco volta ao cartão de origem.
- [ ] **Step 3: `main.js`** junta tudo: `initStage({ reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches })`, `renderModels(...)`, liga os botões do rodapé (WhatsApp sem texto pronto, Instagram em `https://instagram.com/{SHOP.instagram}`; os dois somem se o valor estiver vazio).
- [ ] **Step 4: Verificar no Playwright (Review Focus 1, 2 e 5).**
  - Com `SHOP.whatsapp = ''`: o botão diz `WhatsApp em breve` e não tem `href`.
  - Trocar temporariamente na página (`browser_evaluate`) para `'+55 (11) 98765-4321'`, escolher Lavanda/Creme/Grande e digitar `Para Ana & João ✨` com uma quebra de linha. O `href` começa com `https://wa.me/5511987654321?text=` e o texto decodificado é igual a `buildOrderMessage` com essas escolhas.
  - O modelo com `preco: null` mostra `Sob consulta`; nenhum cartão mostra `null`, `undefined` ou imagem quebrada (`img.naturalWidth > 0` para as fotos que existirem).
  - Navegação só com teclado: Tab até o cartão, Enter abre, Esc fecha e o foco volta ao cartão.
  - Capturas de Modelos e do diálogo em 1440×900 e 390×844.
- [ ] **Step 5:** `npm test`. Esperado: tudo PASS.
- [ ] **Step 6: Commit** `feat: vitrine de modelos e pedido pelo WhatsApp`

---

### Task 5: Revisão final

**Files:**
- Create: `README.md` (como editar `js/data.js`, trocar fotos em `assets/img/`, ver o site localmente e onde está o rascunho da homenagem)

- [ ] **Step 1:** `npm test` e console do Playwright sem erros nem avisos em toda a jornada: abertura, rolagem, Modelos, diálogo e rodapé.
- [ ] **Step 2:** Conferir em 1440×900, 768×1024 e 390×844 os itens da checklist da seção 9 da referência (adaptados à nova marca) e: textos ≥ 11 px (`getComputedStyle` em todos os nós de texto) e alvos de toque ≥ 24 px (links e botões).
- [ ] **Step 3:** Escrever o README com a lista "Pendências da família": número do WhatsApp, Instagram, fotos, produtos e preços, opções, prazo, texto da homenagem, grafia de "Ateliê" e o aviso sobre epóxi perto da chama.
- [ ] **Step 4: Commit** `docs: guia de edição e pendências`
