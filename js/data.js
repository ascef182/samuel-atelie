// Tudo o que a Samuel Atelie edita fica neste arquivo.

export const SHOP = {
  name: 'Samuel Atelie',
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

// PROVISÓRIO: trocar pelos modelos reais. foto: caminho como 'assets/img/modelo-1.jpg' ou null.
export const PRODUCTS = [
  { id: 'modelo-1', nome: 'Modelo provisório 1', descricao: 'Vela em pote de vidro âmbar.', preco: 89, foto: null },
  { id: 'modelo-2', nome: 'Modelo provisório 2', descricao: 'Vela com mensagem personalizada.', preco: 109, foto: null },
  { id: 'modelo-3', nome: 'Modelo provisório 3', descricao: 'Peça decorativa feita à mão.', preco: null, foto: null },
  { id: 'modelo-4', nome: 'Modelo provisório 4', descricao: 'Kit presente com vela e fósforos.', preco: 149, foto: null },
];

// PROVISÓRIO: mídia do design original, até chegarem as fotos reais das peças.
const img = (file, w) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(
    `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/${file}`
  )}&w=${w}&q=85`;

export const MEDIA = {
  video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261129_074232_e46c42af-f698-4426-8a68-ef2865859682.mp4',
  poster: img('hf_20261129_074107_a654ec59-243b-4b13-8c7c-b5b5494e3a9b.png', 1600),
  sheet: img('hf_20261129_065447_3be331e2-131d-4a8a-9536-15be32842c1a.png', 2400),
  plate: img('hf_20261129_065442_c1705a89-4082-4678-9314-ff89de986495.png', 1600),
};
