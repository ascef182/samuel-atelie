// Funções puras do pedido: preço, telefone, mensagem e link do WhatsApp.
import { SHOP } from './data.js';

export const MAX_MENSAGEM = 120;

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatPrice(preco, { aPartirDe = false } = {}) {
  if (typeof preco !== 'number') return 'Sob consulta';
  return (aPartirDe ? 'A partir de ' : '') + BRL.format(preco);
}

export function normalizePhone(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '').replace(/^0+/, ''); // 011…, 0055…
  if (digits.length === 10 || digits.length === 11) return '55' + digits;
  if (digits.length >= 12 && digits.length <= 15) return digits;
  return '';
}

// escolhas: pares [rótulo, valor] na ordem em que aparecem na personalização.
export function buildOrderMessage({ produto, escolhas = [], mensagem = '' }) {
  const texto = String(mensagem).trim().slice(0, MAX_MENSAGEM);
  const feitas = escolhas.filter(([, v]) => v);

  if (!feitas.length) {
    // Peça não personalizável: abre a conversa só com o interesse e a ideia da cliente.
    const intro = `Olá! Tenho interesse em: ${produto}.`;
    return texto ? `${intro}\n\nO que imaginei: "${texto}"` : intro;
  }
  const lines = [`Olá! Quero encomendar uma peça da ${SHOP.name}.`, '', `Modelo: ${produto}`,
    ...feitas.map(([k, v]) => `${k}: ${v}`)];
  if (texto) lines.push(`Mensagem na peça: "${texto}"`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(phone, text) {
  const digits = normalizePhone(phone);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
