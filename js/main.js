import { MEDIA } from './data.js';
import { initStage } from './stage.js';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  if (!a) { if (!e.target.closest('.menu-btn, #menu-panel')) closeMenu(); return; }
  e.preventDefault();
  closeMenu();
  const hash = a.classList.contains('explore') ? '#explorar' : a.getAttribute('href');
  stage.scrollTo(hash);
  if (hash !== '#explorar') history.replaceState(null, '', hash);
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

export { stage };
