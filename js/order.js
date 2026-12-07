// Funções puras do pedido: preço, telefone, mensagem e link do WhatsApp.
import { SHOP } from './data.js';

export const MAX_MENSAGEM = 120;

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatPrice(preco) {
  return typeof preco === 'number' ? BRL.format(preco) : 'Sob consulta';
}

export function normalizePhone(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '').replace(/^0+/, ''); // 011…, 0055…
  if (digits.length === 10 || digits.length === 11) return '55' + digits;
  if (digits.length >= 12 && digits.length <= 15) return digits;
  return '';
}

export function buildOrderMessage({ produto, aroma, cor, tamanho, mensagem = '' }) {
  const lines = [
    `Olá! Quero encomendar uma peça da ${SHOP.name}.`,
    '',
    `Modelo: ${produto}`,
    `Aroma: ${aroma}`,
    `Cor: ${cor}`,
    `Tamanho: ${tamanho}`,
  ];
  const texto = String(mensagem).trim().slice(0, MAX_MENSAGEM);
  if (texto) lines.push(`Mensagem na peça: "${texto}"`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(phone, text) {
  const digits = normalizePhone(phone);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
