import { MEDIA, PRODUCTS, OPTIONS, SHOP } from './data.js';
import { initStage } from './stage.js';
import { renderModels, openCustomizer } from './catalog.js';
import { buildWhatsAppUrl } from './order.js';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Mídia de cada lugar (js/data.js): texto = foto própria; objeto = recorte provisório.
for (const el of document.querySelectorAll('[data-media]')) {
  const m = MEDIA[el.dataset.media];
  if (!m) continue;
  const { src, size = 'cover', pos = 'center' } = typeof m === 'string' ? { src: m } : m;
  el.style.backgroundImage = `url("${src.replace(/["\\\n]/g, encodeURIComponent)}")`;
  el.style.backgroundSize = size;
  el.style.backgroundPosition = pos;
}

// A vitrine é montada antes do palco, para que as medidas de rolagem já incluam os cartões.
const dialog = document.querySelector('#personalizar');
renderModels(document.querySelector('.models-grid'), PRODUCTS, (p, card) => openCustomizer(dialog, p, OPTIONS, SHOP, card));

// Rodapé: links somem enquanto os dados não forem preenchidos.
const whats = document.querySelector('.f-whats'), insta = document.querySelector('.f-insta');
const whatsUrl = buildWhatsAppUrl(SHOP.whatsapp, `Olá! Vim pelo site da ${SHOP.name}.`);
if (whatsUrl) {
  whats.href = whatsUrl;
  const d = whatsUrl.match(/wa\.me\/55(\d{2})(\d+)/); // número visível: (35) 99125-6609
  whats.querySelector('.f-val').textContent = d ? `(${d[1]}) ${d[2].slice(0, -4)}-${d[2].slice(-4)}` : 'Conversar';
} else whats.hidden = true;
const finalCta = document.querySelector('.tb-whats');
const finalUrl = buildWhatsAppUrl(SHOP.whatsapp, `Olá! Vim pelo site da ${SHOP.name} e quero criar algo especial.`);
if (finalUrl) finalCta.href = finalUrl;
else { finalCta.setAttribute('aria-disabled', 'true'); finalCta.firstChild.textContent = 'WHATSAPP EM BREVE '; }
const instaUser = SHOP.instagram.replace(/^@/, '');
if (instaUser) {
  insta.href = `https://instagram.com/${encodeURIComponent(instaUser)}`;
  insta.querySelector('.f-val').textContent = '@' + instaUser;
} else insta.hidden = true;
const pending = document.querySelector('.f-pending');
const faltam = [!whatsUrl && 'WhatsApp', !SHOP.instagram && 'Instagram'].filter(Boolean);
pending.hidden = !faltam.length;
if (faltam.length) pending.textContent = `${faltam.join(' e ')} em breve.`;
if (SHOP.prazo) document.querySelector('.f-prazo').textContent = SHOP.prazo;
document.querySelector('.f-year').textContent = String(new Date().getFullYear());

const stage = initStage({ reducedMotion, media: MEDIA });

// Links internos usam a rolagem do palco (termina a abertura se ainda estiver rodando).
const menuBtn = document.querySelector('.menu-btn');
const menuPanel = document.querySelector('#menu-panel');
const closeMenu = () => { menuPanel.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); };
menuBtn.addEventListener('click', () => {
  const open = menuPanel.hidden;
  menuPanel.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (a && a.closest('dialog')) return;
  if (!a) { if (!e.target.closest('.menu-btn, #menu-panel')) closeMenu(); return; }
  e.preventDefault();
  closeMenu();
  const hash = a.classList.contains('explore') ? '#explorar' : a.getAttribute('href');
  stage.scrollTo(hash); // sem gravar no endereço: o reload volta ao topo
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

export { stage };
