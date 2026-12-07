# Samuel Atelie — site

Site de uma página: abertura animada, "O ateliê", vitrine de modelos e pedido personalizado pelo WhatsApp. O site não tem carrinho nem pagamento e não guarda dados de ninguém.

## Ver no computador

```bash
cd samuel-atelie
python3 -m http.server 4173
```

Abra http://localhost:4173. Para rodar os testes: `npm test`.

## Como editar

Quase tudo fica em **`js/data.js`**:

- `SHOP`: número do WhatsApp (pode ser escrito como `+55 (11) 98765-4321`), Instagram (sem @) e prazo de produção. Enquanto o número estiver vazio, o botão de pedido mostra "WhatsApp em breve".
- `OPTIONS`: as opções de personalização de cada tipo de peça (`vela` e `resina`): aroma, cor, flores secas, folha de ouro, tamanho. Cada grupo tem um título (`label`) e as escolhas (`values`).
- `PREVIEW_COLORS`: o tom que a prévia ilustrativa usa para cada cor. Ao criar uma cor nova em `OPTIONS`, adicione o tom aqui (os testes avisam se faltar).
- `PRODUCTS`: os modelos. Para pôr foto, salve a imagem em `assets/img/` e use `foto: 'assets/img/nome.jpg'`. `preco: null` mostra "Sob consulta". `tipo: 'vela'` ou `'resina'` escolhe as opções e o desenho da prévia; `tipo: null` abre o pedido só com "Conte o que você imaginou".
- `MEDIA`: vídeo e fotos da abertura e do painel. Também ficam em `css/site.css` (`--sheet`, `--plate`, `--poster`) e no `<link rel="preload">` do `index.html`.

Os textos estão em `index.html`. As medidas e os tempos da animação seguem `docs/referencia-design.md`.

## Identidade (tirada da logo)

- **Cores** (variáveis no topo de `css/site.css`): nude `#eacbaf` e `#f2dfcc` (fundo), chocolate `#4f250c` (letras), cobre `#8f4a16` (detalhes em texto), dourado `#f0ab6f` (brilho sobre fundo escuro), cacau `#2a1408` e `#3a1d0c` (seções escuras).
- **Fontes:** Cormorant Garamond (nome e títulos, a mais próxima do "SAMUEL" da logo) e Inter (textos). Os títulos grandes animados ("A ESSÊNCIA", "FEITOS PARA VOCÊ") seguem em Inter.
- **Logo em vetor:** `assets/logo/monograma.svg` (o "S" com a gota) e os símbolos `#mono`, `#wordmark` e `#fita` no início do `index.html`. O monograma é gerado por `logos/make_monogram.py`. A arte original fica em `assets/logo/logo-original.jpg` e aparece no painel "A essência".
- **Favicon:** `assets/favicon.svg` (monograma chocolate sobre nude).

## Pendências

- [ ] **Vídeo e foto da abertura.** Ainda são do design original e **mostram "LUMEN & WICK" no rótulo da vela**. Não publicar o site antes de trocá-los. (O cartão de fotos e o painel já usam as peças e a logo.)
- [x] Número do WhatsApp
- [ ] Instagram: o endereço do perfil (`SHOP.instagram` em `js/data.js`, sem @). Hoje o rodapé mostra "Instagram em breve."
- [ ] Opções reais de vela (aromas, cores, tamanhos) e de resina (cores, flores, folha de ouro, tamanhos)
- [ ] Prazo de produção
- [x] Grafia do nome: "Samuel Ateliê"
- [ ] Texto da "Nossa história". Até ele chegar, "CONHEÇA NOSSA HISTÓRIA" leva ao contato.
- [x] Fotos dos modelos com direção de arte padronizada (`assets/img/`, 720×900, geradas a partir de `fotos/`)
- [ ] Conferir se cada foto padronizada mostra a peça exatamente como ela é
- [ ] Conferir nomes e descrições das 24 peças e definir os preços (hoje todas "Sob consulta")
- [ ] Fotos de velas (o catálogo atual não tem velas personalizáveis, só a vela sacra)
- [ ] Peças com epóxi: se a resina fica perto da chama, confirmar com o fornecedor que é segura para isso. Resina comum pode amolecer, soltar fumaça ou pegar fogo.
