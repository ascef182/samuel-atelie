# Samuel Atelie: desenho da marca e do site

## Contexto
Rebrand para **Samuel Atelie**, loja de velas personalizadas. O nome homenageia o Samuel, que partiu aos 4 anos. A irmã de quem pede transforma esse amor em objetos feitos à mão, para iluminar a casa das pessoas. Base visual: o texto de landing page "Lumen & Wick" enviado na conversa (chamado aqui de "original").

## Objetivos
- Quem visita sente a história, vê as peças, personaliza e envia o pedido pelo WhatsApp.
- Funciona muito bem no celular.

**Fora do escopo:** carrinho, pagamento online, conta de cliente, painel de edição.

**Seria um fracasso se:** a homenagem soasse como apelo de venda, a marca fictícia ou "desde 1872" aparecesse, ou pedir fosse difícil.

## Caminhos considerados
- **A (escolhido):** design animado + catálogo, personalização e rodapé. Mantém o encanto, com mais trabalho e testes.
- **B:** mesma identidade sem animação de rolagem. Mais leve, menos marcante.
- **C:** Wix, Canva ou similar. Fácil de editar, design apenas aproximado.

## Marca
- **Nome:** "Samuel Atelie", como escrito no pedido. Em português o usual é "Ateliê": confirme a grafia.
- **Logo:** wordmark "SAMUEL ATELIE" em Libre Caslon Text, com um pequeno sinal de chama.
- **Cores:** as do original: creme `#f3e7d5`, âmbar `#e3a04a`, tinta `#1a140c`, escuro `#181616`.
- **Fontes:** Inter, Libre Caslon Text e Fraunces, com os acentos do português.
- **Voz:** calma, íntima e simples. Todo o site em português do Brasil.
- **Homenagem:** nada sobre a memória do Samuel por enquanto (decisão de 2026-12-07). O site fala só das peças e do ateliê.
- **Design:** o mesmo do original, copiado com a marca dela (decisão de 2026-12-07). Mesma estrutura, medidas, animações e mídia do original como provisória, até chegarem as fotos reais.

## Site
1. **Abertura e hero:** como no original. Título "SAMUEL", subtítulo "ATELIE". "SAMUEL" é mais largo que "LUMEN", então o tamanho precisa ser ajustado para não cortar.
2. **Cartões do hero:** o selo "Since 1872" vira "VELAS únicas", sem data inventada e sem homenagem.
3. **Painel e grade:** "OUR RITUAL" vira "NOSSA LUZ", com a história e o artesanato.
4. **Modelos (novo, já na primeira versão):** vitrine em grade com foto, nome e preço ou "sob consulta" de cada modelo. Tocar em um modelo leva à personalização dele. O link "MODELOS" no menu e o "DESCOBRIR" do hero vão direto para a seção, sem precisar passar por toda a animação. Enquanto não houver fotos, os cartões aparecem marcados como provisórios.
5. **Personalização (novo):** aroma, cor, tamanho e mensagem; o botão abre o WhatsApp com o pedido já escrito (`wa.me/<número>?text=...`). O site não guarda dados.
6. **Rodapé (novo):** WhatsApp, Instagram, cuidados com a vela e prazo de produção.

## Como será feito (decisões minhas, pode corrigir)
- HTML, CSS e JavaScript sem framework, em uma pasta nova: `/Users/pam/samuel-atelie`.
- Produtos e opções em um único arquivo, `products.js`, para facilitar trocas.
- O original usa uma tela fixa e não permite seções abaixo. Ela passa a ser `sticky` dentro de um bloco alto, para o catálogo vir depois da animação.
- Vídeo e fotos do original entram como provisórios, até chegarem as fotos reais das peças.
- Mantidos do original: layout para retrato, `prefers-reduced-motion`, texto mínimo de 11 px e áreas de toque de 24 px.
- Publicação só quando você pedir, em hospedagem cujo plano permita uso comercial.

## Preciso de vocês (o site começa com provisórios)
- Número do WhatsApp e Instagram.
- Fotos das peças.
- Lista de produtos, preços, opções de personalização e prazo.
- Se há peças em epóxi ou outros materiais além de velas no catálogo.

**Segurança:** se alguma vela usa epóxi como recipiente ou decoração perto da chama, confirmem com o fornecedor antes de vender. Resina comum pode amolecer, soltar fumaça ou pegar fogo.

## Verificação
- Servidor local e navegador em 1440×900, 768×1024 e 390×844: sem cortes ou sobreposições.
- A animação avança e volta com a rolagem, e o catálogo aparece depois dela.
- Com movimento reduzido, tudo continua legível e utilizável.
- O link do WhatsApp leva o produto e as escolhas, com acentos corretos.
- Console sem erros; nenhuma ocorrência de "Lumen", "Wick" ou "1872" no texto.

## Depois da aprovação
Usar `superpowers:writing-plans` para detalhar as etapas antes de escrever o código.
