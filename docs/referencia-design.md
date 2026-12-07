# Referência: landing "Lumen & Wick" (texto enviado pela usuária, condensado)

Fonte das medidas e tempos da animação. Desktop em 1440×900. `u` = `min(100vw/1440, 100vh/900)`; retrato (`max-aspect-ratio:1/1`) `min(100vw/390, 100vh/844)`.

## Mídia
- Vídeo 1276×720, 5,04 s, sem som: `<video muted playsinline preload="auto">`, sem loop/autoplay, iniciado por script, cover; toca uma vez e para no último quadro.
- Pôster: div atrás do vídeo, background cover.
- Folha de fotos 2×2 (TL mulher cheirando vela; TR mulher olhos fechados; BL mão acendendo; BR bandeja vista de cima). Preload.
- Foto do produto: 3º plano do cartão de fotos, background-size 290% auto, position 50% 60%.
- Recorte de célula: caixa `container-type:size; overflow:hidden`; filho `.ph` absoluto centralizado `translate(-50%,-50%) scale(var(--k,1))`, quadrado, largura `calc(max(100cqw,100cqh)*1.03)`, background-size `201.5% 201.5%`, position `0 0` TL, `100% 0` TR, `0 100%` BL, `100% 100%` BR.
- Lenis 1.1.13: lerp .06, smoothWheel, syncTouch, syncTouchLerp .06; chamar `lenis.raf(now)` no único loop rAF.

## Tokens
stage #181616, stage2 #2a2723, amber #e3a04a, cream #f3e7d5, ink #1a140c, card #221d18, placeholder #2a2320. Texto pequeno `max(11px, …)`.

## DOM (z: glow/caption base, vídeo, nav 20, UI lateral 11, título/Discover/Explore 12, painel 30)
1. Glow: círculo 620u, centro left 50% top 60%, radial-gradient(closest-side, rgba(227,160,74,.55), rgba(227,160,74,.22) 45%, transparent), blur 18u.
2. Legenda: top 80.6%, centralizada, Inter 300 13u, rgba(26,20,12,.55), ls .01em.
3. `.vid`: inset 0, bg #181616, `clip-path: inset(var(--ct) var(--cr) var(--cb) var(--cl) round var(--cr0))`; pôster + vídeo; `::after` gradiente lateral `linear-gradient(90deg, rgba(14,12,11,.35), transparent 30%, transparent 62%, rgba(14,12,11,.35))` com opacidade = grow.
4. Nav altura 72u, cor `--navc` (tinta→branco). Logo Libre Caslon 24u, lh 1, ls .01em, left 32u top 24u. Links centralizados top 28u gap 40u Inter 500 13.5u ls .02em. Menu right 30u top 27u 46×16u, duas linhas 1.5px. Linha fina left 32u→right 30u, top 71u, 1px currentColor .55.
5. UI do hero (branca): nota left 2.2% top 12.9% (Inter 500 13.5u + pílula 12u ls .08em padding 3u 12u borda 1px âmbar, margin-left 10u; abaixo, 10u de gap, duas linhas 13u lh 1.45 opacidade .8). Selo left 2.3% top 28.6% w 22% h 24.6%, borda 1px rgba(227,160,74,.75), raio 16u, centro, padding-top 20u: louro SVG 46×62u (traço #f3e7d5 1.3, haste curva, 5 pares de folhas), centro (9.5u ls .2em âmbar 500 / Libre Caslon 36u), louro espelhado; título Inter 300 22u 14u acima; texto 12.5u lh 1.45 .8; seta 36u, 12u abaixo. Cartão de fotos left 2.3% top 55.6% w 22% h 31.8% raio 14u bg #2a2320: TL, BL, produto; um por vez.
6. Título: h1 Inter 100 112u lh .82 ls -.005em; parágrafo 28u abaixo, 390u, Inter 400 16.5u lh 1.6. Slot hero left 69.1% top 35.2%; slot loader centralizado top 10.6% (cor tinta). Duas cópias invisíveis marcam os slots; o bloco visível fica no slot hero e se move por transform.
7. DISCOVER → left 69.1% top 62.4%, Inter 500 15u ls .32em, gap 16u, seta 34u.
8. EXPLORE MORE centralizado top 94.3%, Inter 500 13u ls .24em, linha 1px×40u 10u abaixo (.7). Cor tinta→branco com o nav.
9. Painel: absoluto, largura total, altura 91vh, creme, raio 28u no topo, `translateY(top)`, z 30. Título "OUR "(100)+"RITUAL"(600) lh .82, origin 0 0, fonte 104u, escala até 88u no passo 1. Texto (duas cópias, centralizada e à esquerda, crossfade) 430u Inter 14.5u lh 1.55 rgba(26,20,12,.82). Link DISCOVER. Cartão de texto #221d18, texto creme, raio 14u, padding 30u, ícone + redondo 26u (14u do canto); título Fraunces 300 33u lh 1.18; texto 13.5u lh 1.55 .85 max 330u; "Learn more →" em right 30u bottom 26u, 13u, sublinhado 1px. Bloco L (TR) com ícone ↗, bloco R (BR) com ícone →; raio 14u, sombra `0 10u 30u rgba(26,20,12,.18)`; ícones 26u (mín 22px) borda 1px branca.

Slots do painel:
| Slot | Passo 1 | Passo 2 |
|---|---|---|
| Título | centralizado, top 9.2vh, 88u | left 24u, top 22u, 104u |
| Texto | centralizado, top 9.2vh+96u | right 170u, top 20u, à esquerda |
| Discover | centralizado, top 9.2vh+192u | borda direita do texto −150u, top 92u |
| Bloco L | centro 12.5vw/13.7vh, quadrado 144u | left 24u, top 128u, w 56%−32u, bottom 16u |
| Bloco R | centro 89.7vw/22.5vh, quadrado 144u | right 24u, bottom 16u, w 44%−32u, h 58% de (painel−160u)−16u |
| Cartão | fora da tela à direita | right 24u, top 128u, w 44%−32u, h 42% de (painel−160u) |

## Retrato
Nav sem links; logo left 20u top 22u 19u (mín 14px); menu right 20u top 20u 30u; linha top 58u; altura 60u. Título centralizado: 76u; parágrafo 320u 13.5u (mín 12px) 16u abaixo; slots hero e loader centralizados em top 12.2%. Discover centralizado top 30.6%. Vídeo e pôster: largura `min(260vw,150vh)`, aspecto 1276/720, centro left 50% top 44%, máscara `linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)`. Nota oculta. Selo left 4.6% bottom 10.4% w 44% altura auto padding 14u 10u 12u, louros 26×36u, ano 26u, título 16u, texto 11px. Cartão de fotos right 4.6% bottom 10.4% w 44% h 168u. Explore 93.2%, linha 24u. Legenda 77%. Glow 420u. Painel passo 1: título 50u top 8vh; texto 300u em 8vh+58u; discover 8vh+150u; blocos 76u em left 14u / 8vh+140u e right 14u / 8vh+162u. Passo 2: título 56u left 16u top 18u; texto (300u) left 16u top 76u; discover left 16u top 174u; bloco L largura total (16u) de top 206u até 33%+16u acima do fundo; cartão embaixo à esquerda e bandeja embaixo à direita, cada 50%−22u × 33%−12u, 16u do fundo. Cartão: padding 14u, título 19u com 30u à direita, texto oculto, link em right 14u bottom 12u. Bloco da abertura: retrato 50vw×32vh, paisagem 18.3vw×36vh, centro x 50% y 60%.

## Abertura (t em s; início = canplay do vídeo ou 2,5 s; remove `.pre` e dá play; Lenis parado)
| Elemento | Início | Fim | Movimento | Easing |
|---|---|---|---|---|
| Ocioso | 0 | 0.59 | bloco com vídeo, brilho, legenda | — |
| Recorte bloco→tela cheia | 0.592 | 1.488 | insets→0, raio 4px→0, sombra lateral 0→1 | cubic-bezier(.88,.08,.48,.84) |
| Brilho | 0.592 | ~1.15 | 1 − grow×1.6 | grow |
| Legenda | 0.592 | 0.942 | 1→0 | linear |
| Título | 0.96 | 1.488 | do slot loader ao hero | easeInOutCubic |
| Cor de título/nav/explore | grow | grow≈.71 | canal = lerp(tinta, 255, clamp(grow×1.4)) | grow |
| Selo e cartão de fotos | 1.168 | 1.488 | translateX de −(offsetLeft+width+20px) a 0 (retrato: cartão vem da direita) | easeOutCubic |
| Nota e Discover | 1.232 | 1.6 | opacidade 0→1, translateY 12px→0 | easeOutCubic |
| Fim | 1.65 | — | introDone, Lenis start | — |
Cartão de fotos: a partir de 1.168, corte seco a cada 2.08 s, TL→BL→produto; `--k` = 1 + 0.06 × (tempo no plano / 2.08).

## Rolagem (s = lenis.scroll, H = innerHeight, W = innerWidth)
- Painel: top = max(H − s, 0.09H). Passo 1 em s = 0.375H; passo 2 em s = 0.91H (máximo).
- Primeiro plano do hero sobe 1:1 via `translate: <x da abertura> <y − s>`; o = clamp((offsetTop + h/2 − s − 0.1H)/(0.32H)); opacidade × o; `blur((1−o)×9px)` se o < 1. Vídeo fica parado.
- g = clamp((s − 0.375H)/(0.535H)). Título: translate lerp entre slots, escala lerp(h1/h2, 1, g). Texto: as duas cópias se movem; a centralizada some e a da esquerda aparece em g .38→.46. Discover: entre slots. Blocos: left/top/width/height lerp (tamanho real). Rotação segue com atraso: alvo −12°×(1−g) L, +12°×(1−g) R, fator f = 1 − (1 − 0.14)^(dt×60). Cartão de texto: k segue clamp((g−0.3)/0.6) com f; translateX((1 − easeOutCubic(k)) × (W − slotLeft + 30)).
- Redimensionar: medir de novo slots (relativos ao painel), bloco da abertura, deslocamento do título e espaçador.

## Movimento reduzido
Sem abertura (insets 0, sem brilho/legenda, título/nav/explore brancos), vídeo no último quadro, sem Lenis (rolagem nativa move o mesmo layout), sem animações/transições CSS.
