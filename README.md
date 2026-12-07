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
- `OPTIONS`: aromas, cores e tamanhos que aparecem na personalização.
- `PRODUCTS`: os modelos. Para pôr foto, salve a imagem em `assets/img/` e use `foto: 'assets/img/nome.jpg'`. `preco: null` mostra "Sob consulta".
- `MEDIA`: vídeo e fotos da abertura e do painel. Também ficam em `css/site.css` (`--sheet`, `--plate`, `--poster`) e no `<link rel="preload">` do `index.html`.

Os textos estão em `index.html`. As medidas e os tempos da animação seguem `docs/referencia-design.md`.

## Pendências

- [ ] **Vídeo e fotos de verdade.** A mídia atual é a do design original e **mostra "LUMEN & WICK" no rótulo da vela**. Não publicar o site antes de trocá-la.
- [ ] Número do WhatsApp e Instagram
- [ ] Fotos, nomes, descrições e preços dos modelos
- [ ] Aromas, cores e tamanhos reais
- [ ] Prazo de produção
- [x] Grafia do nome: "Samuel Ateliê"
- [ ] Texto da "Nossa história". Até ele chegar, "CONHEÇA NOSSA HISTÓRIA" leva ao contato.
- [ ] Fotos com direção de arte padronizada (mesmo fundo, luz e enquadramento), sem alterar a peça
- [ ] Catálogo: hoje lista principalmente velas, mas as fotos recebidas são de resina (abridores, bandejas, porta-joias, mesa com flores, peça sacra)
- [ ] Peças com epóxi: se a resina fica perto da chama, confirmar com o fornecedor que é segura para isso. Resina comum pode amolecer, soltar fumaça ou pegar fogo.
