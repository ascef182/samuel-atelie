// Tudo o que a Samuel Ateliê edita fica neste arquivo.

export const SHOP = {
  name: 'Samuel Ateliê',
  whatsapp: '',   // ex.: '+55 11 98765-4321' (PROVISÓRIO: falta o número)
  instagram: '',  // ex.: 'samuelatelie', sem @ (PROVISÓRIO)
  prazo: '',      // ex.: '7 dias úteis' (PROVISÓRIO)
};

// PROVISÓRIO: trocar pelas opções reais
export const OPTIONS = {
  aromas: ['Sem aroma', 'Baunilha', 'Lavanda', 'Algodão'],
  cores: ['Âmbar', 'Creme', 'Branco'],
  tamanhos: ['Pequena', 'Média', 'Grande'],
};

// foto: caminho como 'assets/img/vela-ambar.jpg' ou null (mostra um bloco provisório).
// aPartirDe: mostra "A partir de" antes do preço. preco: null mostra "Sob consulta".
// personalizavel: false abre o pedido só com o campo "Conte o que você imaginou".
export const PRODUCTS = [
  { id: 'vela-ambar', nome: 'Vela em vidro âmbar', descricao: 'Um toque de aconchego para transformar o ambiente e acompanhar seus momentos de pausa.',
    preco: 89, aPartirDe: true, foto: null, cta: 'PERSONALIZAR →', personalizavel: true },
  { id: 'velas-personalizadas', nome: 'Velas personalizadas', descricao: 'Uma mensagem, um nome ou uma ocasião especial. Um presente com a sua identidade.',
    preco: 109, aPartirDe: true, foto: null, cta: 'PERSONALIZAR →', personalizavel: true },
  { id: 'pecas-artesanais', nome: 'Peças artesanais', descricao: 'Criações feitas à mão para dar personalidade aos seus espaços.',
    preco: null, aPartirDe: false, foto: null, cta: 'CONHECER PEÇAS →', personalizavel: false },
  { id: 'kits-presente', nome: 'Kits para presentear', descricao: 'Uma combinação especial para surpreender em aniversários, celebrações ou sem precisar de motivo.',
    preco: 149, aPartirDe: true, foto: null, cta: 'MONTAR MEU PRESENTE →', personalizavel: true },
];

// Fotos e vídeo de cada lugar do site. Para usar uma foto sua, troque o valor por um caminho,
// por exemplo cartao1: 'assets/img/cartao-1.jpg'. Formatos no README.
// PROVISÓRIO: mídia do design original (mostra outra marca no rótulo). Trocar antes de publicar.
const img = (file, w) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(
    `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/${file}`
  )}&w=${w}&q=85`;
const SHEET = img('hf_20261129_065447_3be331e2-131d-4a8a-9536-15be32842c1a.png', 2400);
const PLATE = img('hf_20261129_065442_c1705a89-4082-4678-9314-ff89de986495.png', 1600);
// Recorte de uma das 4 fotos da folha 2×2 provisória.
const cell = (pos) => ({ src: SHEET, size: '201.5% 201.5%', pos });

export const MEDIA = {
  heroVideo: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261129_074232_e46c42af-f698-4426-8a68-ef2865859682.mp4', // ou null: o hero usa só a foto
  heroFoto: img('hf_20261129_074107_a654ec59-243b-4b13-8c7c-b5b5494e3a9b.png', 1600),
  cartao1: cell('0 0'),
  cartao2: cell('0 100%'),
  cartao3: { src: PLATE, size: '290% auto', pos: '50% 60%' },
  painelGrande: cell('100% 0'),
  painelPequeno: cell('100% 100%'),
};
