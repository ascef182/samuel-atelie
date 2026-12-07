// Vitrine de modelos e diálogo de personalização. Todo dado entra por textContent.
import { formatPrice, buildOrderMessage, buildWhatsAppUrl, MAX_MENSAGEM } from './order.js';
import { createPreview } from './preview.js';

const h = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text != null) el.textContent = text;
  return el;
};

function flameSvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#flame');
  svg.append(use);
  return svg;
}

export function renderModels(container, products, onSelect) {
  container.replaceChildren(...products.map((p) => {
    const card = h('button', 'model-card');
    card.type = 'button';
    card.dataset.id = p.id;

    const photo = h('div', 'model-photo');
    if (p.foto) {
      const img = h('img');
      img.src = p.foto; img.alt = p.nome; img.loading = 'lazy';
      photo.append(img);
    } else {
      const ph = h('div', 'model-ph');
      ph.append(flameSvg(), h('span', 'model-tag', 'foto provisória'));
      photo.append(ph);
    }

    const info = h('div', 'model-info');
    info.append(h('span', 'model-name', p.nome), h('span', 'model-price', formatPrice(p.preco, { aPartirDe: p.aPartirDe })));
    card.append(photo, info);
    if (p.descricao) card.append(h('p', 'model-desc', p.descricao));
    card.append(h('span', 'model-cta', p.cta || 'PERSONALIZAR →'));
    card.addEventListener('click', () => onSelect(p, card));
    return card;
  }));
}

export function openCustomizer(dialog, product, options, shop, returnFocus) {
  dialog.querySelector('.pz-title').textContent = product.nome;
  dialog.querySelector('.pz-price').textContent = formatPrice(product.preco, { aPartirDe: product.aPartirDe });
  const groups = (product.tipo && options[product.tipo]) || [];
  const personalizavel = groups.length > 0;
  const form = dialog.querySelector('.pz');
  form.classList.toggle('pz-opts-hidden', !personalizavel);
  dialog.classList.toggle('has-preview', personalizavel);
  dialog.querySelector('.pz-kicker').textContent = personalizavel ? 'PERSONALIZAR' : 'SOB ENCOMENDA';
  dialog.querySelector('.pz-msg-label').textContent = personalizavel ? 'Mensagem na peça (opcional)' : 'Conte o que você imaginou (opcional)';

  dialog.querySelector('.pz-fields').replaceChildren(...groups.map((g) => {
    const fs = h('fieldset');
    const box = h('div', 'pz-opts');
    box.append(...g.values.map((value, i) => {
      const label = h('label');
      const input = h('input');
      input.type = 'radio'; input.name = g.key; input.value = value; input.checked = i === 0;
      label.append(input, h('span', null, value));
      return label;
    }));
    fs.append(h('legend', null, g.label), box);
    return fs;
  }));
  const draw = personalizavel ? createPreview(dialog.querySelector('.pz-art'), product.tipo, product.forma) : null;

  const textarea = dialog.querySelector('textarea');
  const count = dialog.querySelector('.pz-count');
  const send = dialog.querySelector('.pz-send');
  textarea.value = '';
  textarea.maxLength = MAX_MENSAGEM;

  const update = () => {
    const pick = (n) => form.querySelector(`input[name="${n}"]:checked`)?.value ?? '';
    count.textContent = `${textarea.value.length}/${MAX_MENSAGEM}`;
    if (draw) draw({ ...Object.fromEntries(groups.map((g) => [g.key, pick(g.key)])), mensagem: textarea.value });
    const url = buildWhatsAppUrl(shop.whatsapp, buildOrderMessage({
      produto: product.nome, escolhas: groups.map((g) => [g.label, pick(g.key)]), mensagem: textarea.value,
    }));
    if (url) {
      send.href = url;
      send.removeAttribute('aria-disabled');
      send.textContent = 'Enviar pedido pelo WhatsApp';
    } else {
      send.removeAttribute('href');
      send.setAttribute('aria-disabled', 'true');
      send.textContent = 'WhatsApp em breve';
    }
  };
  dialog.querySelector('.pz').oninput = update;
  dialog.querySelector('.pz').onchange = update;
  update();

  dialog.onclick = (e) => { if (e.target === dialog || e.target.closest('.pz-close')) dialog.close(); };
  dialog.querySelector('.pz').onsubmit = (e) => e.preventDefault(); // Enter numa opção não fecha o diálogo
  dialog.onclose = () => returnFocus?.focus();
  dialog.showModal();
}
