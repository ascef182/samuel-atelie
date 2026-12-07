<div align="center">

<img src="assets/favicon.svg" width="72" alt="">

# Samuel Ateliê

**Site de um ateliê de velas e peças em resina, feito à mão.**<br>
O cliente escolhe uma peça, monta a personalização com prévia ao vivo e o pedido chega pronto no WhatsApp.

[**samuel-atelie.vercel.app**](https://samuel-atelie.vercel.app) · HTML, CSS e JavaScript puros · sem build

<br>

<img src="docs/img/essencia.jpg" alt="Seção A essência: a logo do ateliê em destaque, card de texto e foto de uma peça" width="100%">

</div>

## O problema

Os pedidos do ateliê acontecem no WhatsApp, e cada um começa com a mesma troca de mensagens: qual peça, que cor, se leva flores, qual nome vai gravado. O site encurta essa conversa. O cliente monta a peça sozinho e o ateliê recebe uma mensagem já organizada, sem cadastro, carrinho ou pagamento online.

## Destaques

<table>
<tr>
<td width="50%"><img src="docs/img/personalizar.jpg" alt="Janela de personalização com a prévia do quadro de bodas"></td>
<td width="50%"><img src="docs/img/vitrine.jpg" alt="Vitrine com as peças em cartões alinhados"></td>
</tr>
<tr>
<td><b>Prévia ao vivo da personalização.</b> Cor da resina, flores secas, folha de ouro, tamanho e a mensagem gravada redesenham uma ilustração SVG a cada escolha. O texto quebra em linhas e é cortado com "…" para caber na medalha.</td>
<td><b>Vitrine orientada por dados.</b> As 24 peças vivem em um único arquivo (<code>js/data.js</code>). Cada peça declara seu tipo e formato, e isso decide quais opções e qual desenho aparecem.</td>
</tr>
</table>

- **Pedido pronto no WhatsApp.** As escolhas viram uma mensagem legível ("Cor da resina: Âmbar", "Folha de ouro: Com folha de ouro"…) e um link `wa.me`. Nada é guardado no site.
- **Abertura guiada pela rolagem.** Um palco fixo anima título, cartões e painel conforme o scroll, com uma unidade de escala própria (`--u`) que mantém as proporções do layout em qualquer tela. Com `prefers-reduced-motion`, a animação é pulada.
- **Identidade tirada da logo.** A paleta foi medida nos pixels da logo original. O monograma "S" foi vetorizado como um traço caligráfico de espessura variável (spline Catmull-Rom com perfil de largura), gerado por [`logos/make_monogram.py`](logos/make_monogram.py), e vira o favicon e o ícone do menu.
- **Seguro por padrão.** Todo texto digitado pelo cliente entra na página por `textContent`, nunca como HTML. A única dependência externa (Lenis, rolagem suave) é carregada com Subresource Integrity.
- **Acessível.** Diálogo nativo `<dialog>`, estados `:focus-visible`, contraste conferido nos textos e `aria-live` no contador de caracteres.

<table>
<tr>
<td width="30%"><img src="docs/img/celular.jpg" alt="Vitrine no celular, em duas colunas"></td>
<td width="70%"><img src="docs/img/rodape.jpg" alt="Rodapé com contatos, cuidados com velas e a logo em vetor"></td>
</tr>
</table>

## Stack e decisões

| | |
|---|---|
| **Front-end** | HTML, CSS e ES modules, sem framework e sem etapa de build. Para uma página com um catálogo pequeno, isso basta, e os dados ficam editáveis por qualquer pessoa. |
| **Rolagem** | [Lenis](https://github.com/darkroomengineering/lenis) para a rolagem suave do palco animado. |
| **Tipografia** | Cormorant Garamond (a mais próxima do "SAMUEL" da logo) e Inter, hospedadas no próprio site. |
| **Testes** | `node:test`, sem dependências: dados do catálogo, mensagem e link do WhatsApp, quebra de texto da prévia e frases obrigatórias da copy aprovada. |
| **Deploy** | Vercel, como site estático. |

## Estrutura

```
index.html          página única: abertura, A essência, vitrine, personalização, rodapé
css/site.css        tokens da marca e estilos
js/data.js          tudo o que o ateliê edita: contatos, peças, opções, mídias
js/stage.js         abertura animada guiada pela rolagem
js/catalog.js       cartões da vitrine e diálogo de personalização
js/preview.js       ilustração SVG da prévia
js/order.js         mensagem do pedido e link do WhatsApp
tests/              testes com node:test
logos/              gerador do monograma em vetor
```

## Rodar localmente

```bash
python3 -m http.server 4173   # abre em http://localhost:4173
npm test                      # 21 testes, sem instalar nada
```

O guia para o ateliê editar peças, preços e contatos está em [`docs/como-editar.md`](docs/como-editar.md).

---

<div align="center">
Site por <a href="https://caza-tech.com">Cazatech</a>
</div>
