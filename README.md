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

## Pendências

- [ ] **Vídeo e fotos de verdade.** A mídia atual é a do design original e **mostra "LUMEN & WICK" no rótulo da vela**. Não publicar o site antes de trocá-la.
- [ ] Número do WhatsApp e Instagram
- [ ] Opções reais de vela (aromas, cores, tamanhos) e de resina (cores, flores, folha de ouro, tamanhos)
- [ ] Prazo de produção
- [x] Grafia do nome: "Samuel Ateliê"
- [ ] Texto da "Nossa história". Até ele chegar, "CONHEÇA NOSSA HISTÓRIA" leva ao contato.
- [x] Fotos dos modelos com direção de arte padronizada (`assets/img/`, 720×900, geradas a partir de `fotos/`)
- [ ] Conferir se cada foto padronizada mostra a peça exatamente como ela é
- [ ] Nomes, descrições e preços das 14 peças (hoje provisórios, todas "Sob consulta")
- [ ] Fotos de velas (o catálogo atual não tem velas personalizáveis, só a vela sacra)
- [ ] Peças com epóxi: se a resina fica perto da chama, confirmar com o fornecedor que é segura para isso. Resina comum pode amolecer, soltar fumaça ou pegar fogo.
