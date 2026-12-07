// Prévia ilustrativa da personalização: um desenho simples (não é foto) que muda com as escolhas.
// Todo texto da cliente entra por textContent.
import { PREVIEW_COLORS } from './data.js';

const NS = 'http://www.w3.org/2000/svg';
const SCALE = { Pequena: 0.8, 'Média': 0.9, Grande: 1 };

// Quebra o texto em até maxLines linhas de até maxChars caracteres, por palavra.
// Palavra maior que a linha é cortada; o que não cabe termina em "…".
export function wrapLines(text, maxChars, maxLines) {
  const lines = [];
  for (const para of String(text ?? '').split('\n')) {
    let line = '';
    for (let word of para.trim().split(/\s+/).filter(Boolean)) {
      while (word.length > maxChars) {
        if (line) { lines.push(line); line = ''; }
        lines.push(word.slice(0, maxChars));
        word = word.slice(maxChars);
      }
      if (!word) continue;
      if (!line) line = word;
      else if (line.length + 1 + word.length <= maxChars) line += ' ' + word;
      else { lines.push(line); line = word; }
    }
    if (line) lines.push(line);
  }
  if (lines.length <= maxLines) return lines;
  const out = lines.slice(0, maxLines);
  const last = out[maxLines - 1];
  out[maxLines - 1] = (last.length >= maxChars ? last.slice(0, maxChars - 1) : last) + '…';
  return out;
}

// Mistura a cor com preto (amt < 0) ou branco (amt > 0).
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const to = amt < 0 ? 0 : 255, a = Math.abs(amt);
  const ch = (v) => Math.round(v + (to - v) * a).toString(16).padStart(2, '0');
  return '#' + ch(n >> 16) + ch((n >> 8) & 255) + ch(n & 255);
}

function el(parent, tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent.append(node);
  return node;
}

function gradient(defs, tag, id, stops, attrs = {}) {
  const g = el(defs, tag, { id, ...attrs });
  for (const [offset, color, opacity = 1] of stops) el(g, 'stop', { offset, 'stop-color': color, 'stop-opacity': opacity });
  return g;
}

// Escreve as linhas centradas em (cx, cy).
function setLines(textEl, lines, cx, cy, size) {
  textEl.replaceChildren();
  textEl.setAttribute('font-size', size);
  const lh = size * 1.18;
  lines.forEach((line, i) => {
    const t = el(textEl, 'tspan', { x: cx, y: cy - ((lines.length - 1) * lh) / 2 + i * lh });
    t.textContent = line;
  });
}

function buildVela(svg) {
  const defs = el(svg, 'defs');
  gradient(defs, 'radialGradient', 'pv-glow', [['0', '#f5c26b', 0.55], ['1', '#f5c26b', 0]]);
  gradient(defs, 'linearGradient', 'pv-glass', [['0', '#fff', 0.28], ['0.35', '#fff', 0.04], ['1', '#000', 0.12]], { x1: 0, x2: 1, y1: 0, y2: 0 });

  const body = el(svg, 'g', { class: 'pv-body', style: 'transform-origin: 150px 264px' });
  el(body, 'circle', { cx: 150, cy: 66, r: 58, fill: 'url(#pv-glow)' });
  el(body, 'ellipse', { cx: 150, cy: 264, rx: 80, ry: 8, fill: 'rgba(79,37,12,.16)' });
  const jar = el(body, 'rect', { x: 88, y: 98, width: 124, height: 166, rx: 18, 'stroke-width': 1.5 });
  el(body, 'rect', { x: 88, y: 98, width: 124, height: 166, rx: 18, fill: 'url(#pv-glass)' });
  const rim = el(body, 'rect', { x: 92, y: 90, width: 116, height: 13, rx: 5 });
  el(body, 'path', { d: 'M150 90 V76', stroke: '#3a2a1a', 'stroke-width': 2, 'stroke-linecap': 'round' });
  el(body, 'path', { d: 'M150 46c4 9 11 13 11 22a11 11 0 0 1-22 0c0-6 3-9 6-12 0 4 2 7 4 7-1-6-1-11 1-17z', fill: '#f2a93b' });
  el(body, 'path', { d: 'M150 60c2 5 5 7 5 11a5 5 0 0 1-10 0c0-3 2-5 3-6z', fill: '#fff3c4' });
  el(body, 'rect', { x: 104, y: 148, width: 92, height: 88, rx: 3, fill: '#fbf5ec', stroke: 'rgba(79,37,12,.18)' });
  const brand = el(body, 'text', { x: 150, y: 164, 'text-anchor': 'middle', 'font-family': 'Inter, sans-serif', 'font-size': 6.5, 'letter-spacing': 1.6, fill: '#8f4a16' });
  brand.textContent = 'SAMUEL ATELIÊ';
  const msg = el(body, 'text', { 'text-anchor': 'middle', 'font-family': 'Cormorant Garamond, Georgia, serif', 'font-weight': 500, fill: '#4f250c' });
  const aroma = el(body, 'text', { x: 150, y: 228, 'text-anchor': 'middle', 'font-family': 'Inter, sans-serif', 'font-size': 7, fill: 'rgba(79,37,12,.6)' });

  return (s) => {
    const c = PREVIEW_COLORS[s.cor] ?? PREVIEW_COLORS['Âmbar'];
    jar.setAttribute('fill', c);
    jar.setAttribute('stroke', shade(c, -0.25));
    rim.setAttribute('fill', shade(c, -0.35));
    body.style.transform = `scale(${SCALE[s.tamanho] ?? 1})`;
    const lines = wrapLines(s.mensagem, 12, 3);
    setLines(msg, lines.length ? lines : ['Sua mensagem'], 150, 194, [13, 13, 12, 11][lines.length]);
    msg.setAttribute('opacity', lines.length ? 1 : 0.4);
    aroma.textContent = s.aroma && s.aroma !== 'Sem aroma' ? s.aroma.toLowerCase() : '';
  };
}

// Posições fixas: a prévia não muda de desenho a cada tecla.
const FLOWERS = [[92, 104, '#d6869b'], [206, 96, '#f1e3c6'], [222, 176, '#e8b04a'], [176, 224, '#d6869b'], [100, 210, '#f1e3c6'], [72, 156, '#e8b04a']];
const FLAKES = [[118, 80], [184, 74], [232, 132], [214, 210], [134, 236], [80, 186], [70, 120], [150, 64], [238, 160], [196, 238], [104, 232], [60, 150], [168, 96], [226, 110]];

function buildResina(svg, forma) {
  const rect = forma === 'retangular';
  const defs = el(svg, 'defs');
  gradient(defs, 'linearGradient', 'pv-gold', [['0', '#f3d27a'], ['0.5', '#c9962e'], ['1', '#f0c867']], { x1: 0, y1: 0, x2: 1, y2: 1 });
  gradient(defs, 'radialGradient', 'pv-shine', [['0', '#fff', 0.45], ['0.6', '#fff', 0.08], ['1', '#fff', 0]], { cx: 0.35, cy: 0.3, r: 0.8 });
  // Forma da peça: círculo ou retângulo com cantos arredondados, recuado em "inset".
  const shape = (parent, inset, attrs) => rect
    ? el(parent, 'rect', { x: 34 + inset, y: 78 + inset, width: 232 - 2 * inset, height: 144 - 2 * inset, rx: Math.max(14 - inset / 2, 4), ...attrs })
    : el(parent, 'circle', { cx: 150, cy: 150, r: 122 - inset, ...attrs });
  shape(el(defs, 'clipPath', { id: 'pv-clip' }), 12);

  const body = el(svg, 'g', { class: 'pv-body', style: 'transform-origin: 150px 150px' });
  shape(body, 0, { fill: 'rgba(79,37,12,.14)', transform: 'translate(4 8)' });
  const handles = rect ? [el(body, 'rect', { x: 22, y: 126, width: 16, height: 48, rx: 6 }), el(body, 'rect', { x: 262, y: 126, width: 16, height: 48, rx: 6 })] : [];
  const rim = shape(body, 0);
  const resin = shape(body, 12);
  shape(body, 20, { fill: 'none', stroke: '#fff', 'stroke-opacity': 0.35, 'stroke-width': 4, 'stroke-dasharray': '0.1 9', 'stroke-linecap': 'round' });

  const flowers = el(body, 'g', { 'clip-path': 'url(#pv-clip)' });
  for (const [x, y, color] of FLOWERS) {
    const f = el(flowers, 'g', { transform: `translate(${x} ${y})` });
    el(f, 'ellipse', { cx: -10, cy: 9, rx: 7, ry: 3, fill: '#7d9a62', transform: 'rotate(35 -10 9)' });
    for (let i = 0; i < 5; i++) el(f, 'ellipse', { cx: 0, cy: -7, rx: 5, ry: 8, fill: color, transform: `rotate(${i * 72})`, opacity: 0.92 });
    el(f, 'circle', { r: 3.5, fill: '#b5762a' });
  }

  const flakes = el(body, 'g', { fill: 'url(#pv-gold)', 'clip-path': 'url(#pv-clip)' });
  FLAKES.forEach(([x, y], i) => el(flakes, 'path', { d: `M${x} ${y}l${4 + (i % 3)} -2 l2 ${4 + (i % 2) * 2} l-6 2z` }));

  const medal = rect
    ? el(body, 'rect', { x: 95, y: 124, width: 110, height: 52, rx: 6, fill: '#fbf5ec', 'stroke-width': 2.5 })
    : el(body, 'circle', { cx: 150, cy: 150, r: 46, fill: '#fbf5ec', 'stroke-width': 3 });
  shape(body, 12, { fill: 'url(#pv-shine)', 'pointer-events': 'none' });
  const msg = el(body, 'text', { 'text-anchor': 'middle', 'font-family': 'Cormorant Garamond, Georgia, serif', 'font-style': 'italic', 'font-weight': 500, fill: '#6b4512' });

  return (s) => {
    const c = PREVIEW_COLORS[s.cor] ?? PREVIEW_COLORS['Cristal'];
    const gold = s.dourado === 'Com folha de ouro';
    rim.setAttribute('fill', gold ? 'url(#pv-gold)' : shade(c, -0.22));
    for (const hd of handles) hd.setAttribute('fill', gold ? 'url(#pv-gold)' : shade(c, -0.4));
    resin.setAttribute('fill', c);
    medal.setAttribute('stroke', gold ? '#c9962e' : shade(c, -0.3));
    flowers.style.display = s.flores === 'Com flores' ? '' : 'none';
    flakes.style.display = gold ? '' : 'none';
    body.style.transform = `scale(${SCALE[s.tamanho] ?? 1})`;
    const lines = rect ? wrapLines(s.mensagem, 15, 2) : wrapLines(s.mensagem, 11, 3);
    const sizes = rect ? [15, 15, 13] : [17, 17, 14.5, 12.5];
    setLines(msg, lines.length ? lines : ['Seu nome'], 150, 150, sizes[lines.length]);
    msg.setAttribute('opacity', lines.length ? 1 : 0.45);
  };
}

// Monta o desenho do tipo de peça em container e devolve update(escolhas) para redesenhar.
export function createPreview(container, tipo, forma) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', tipo === 'resina' ? '0 0 300 300' : '45 20 210 260'); // vela: enquadramento mais fechado
  svg.setAttribute('aria-hidden', 'true');
  container.replaceChildren(svg);
  return tipo === 'resina' ? buildResina(svg, forma) : buildVela(svg);
}
