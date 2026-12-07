// Tudo o que a Samuel Ateliê edita fica neste arquivo.

export const SHOP = {
  name: 'Samuel Ateliê',
  whatsapp: '',   // ex.: '+55 11 98765-4321' (PROVISÓRIO: falta o número)
  instagram: '',  // ex.: 'samuelatelie', sem @ (PROVISÓRIO)
  prazo: '',      // ex.: '7 dias úteis' (PROVISÓRIO)
};

// Opções de personalização de cada tipo de peça. PROVISÓRIO: trocar pelas opções reais.
// key: nome interno; label: título que aparece no site e no pedido; values: as escolhas (a primeira já vem marcada).
export const OPTIONS = {
  vela: [
    { key: 'aroma', label: 'Aroma', values: ['Sem aroma', 'Baunilha', 'Lavanda', 'Algodão'] },
    { key: 'cor', label: 'Cor', values: ['Âmbar', 'Creme', 'Branco'] },
    { key: 'tamanho', label: 'Tamanho', values: ['Pequena', 'Média', 'Grande'] },
  ],
  resina: [
    { key: 'cor', label: 'Cor da resina', values: ['Cristal', 'Âmbar', 'Rosé', 'Esmeralda', 'Grafite'] },
    { key: 'flores', label: 'Flores secas', values: ['Sem flores', 'Com flores'] },
    { key: 'dourado', label: 'Folha de ouro', values: ['Sem folha de ouro', 'Com folha de ouro'] },
    { key: 'tamanho', label: 'Tamanho', values: ['Pequena', 'Média', 'Grande'] },
  ],
};

// Tom que a prévia ilustrativa usa para cada cor. Toda cor nova acima precisa de um tom aqui.
export const PREVIEW_COLORS = {
  'Âmbar': '#c98a3c', 'Creme': '#eadcc0', 'Branco': '#f6f1e8',
  'Cristal': '#dfe7e6', 'Rosé': '#e2a9a6', 'Esmeralda': '#2f7a5a', 'Grafite': '#4b4a50',
};

// foto: caminho como 'assets/img/nome.jpg' ou null (mostra um bloco provisório).
// aPartirDe: mostra "A partir de" antes do preço. preco: null mostra "Sob consulta".
// tipo: 'vela' ou 'resina' (escolhe as opções e o desenho da prévia); null abre o pedido
// só com o campo "Conte o que você imaginou".
// forma (só resina): 'redonda' ou 'retangular', o formato do desenho da prévia.
// PROVISÓRIO: nomes, descrições e preços. Conferir com o ateliê.
const peca = (id, nome, descricao, extra = {}) => ({
  id, nome, descricao, preco: null, aPartirDe: false, foto: `assets/img/${id}.jpg`,
  cta: extra.tipo ? 'PERSONALIZAR →' : 'ENCOMENDAR →', tipo: null, ...extra,
});

export const PRODUCTS = [
  peca('quadro-bodas', 'Quadro de bodas', 'Os nomes e a data do casal em uma peça com folhas douradas e pérolas, para guardar para sempre.',
    { tipo: 'resina', forma: 'redonda' }),
  peca('bandeja-azul', 'Bandeja com flores e alças douradas', 'Flores naturais em resina azul profunda, com alças douradas. Para servir ou decorar.',
    { tipo: 'resina', forma: 'retangular' }),
  peca('tampo-floral', 'Tampo floral', 'Rosas, margaridas e lavanda preservadas em resina, com borda dourada.',
    { tipo: 'resina', forma: 'redonda' }),
  peca('porta-doces', 'Porta-doces de três andares', 'Resina branca com veios dourados para a mesa de festas e cafés especiais.',
    { tipo: 'resina', forma: 'redonda' }),
  peca('bandeja-toucador', 'Bandeja de toucador', 'Flores em resina cristal para receber perfumes e pequenos cuidados.',
    { tipo: 'resina', forma: 'redonda' }),
  peca('kit-lavabo-esmeralda', 'Kit lavabo esmeralda', 'Saboneteira lapidada e bandeja em verde profundo, com detalhe dourado.',
    { tipo: 'resina', forma: 'retangular' }),
  peca('arranjo-bom-pastor', 'Arranjo Bom Pastor', 'Imagem pintada em branco e dourado, cercada de flores. Uma peça de fé para o lar.'),
  peca('vela-sacra', 'Vela decorativa sacra', 'Vela pilar com relevo dourado e pedras brancas.'),
  peca('tabuleiro-xadrez', 'Tabuleiro de xadrez', 'Tabuleiro e peças em resina, nas cores que você escolher.'),
  peca('abridores', 'Abridores de garrafa', 'Com flores, folha de ouro ou efeito mármore. Um presente útil e cheio de personalidade.'),
  peca('vaso-rosto-lotus', 'Vaso rosto e lótus', 'Vaso de rosto sereno com cachepô em flor de lótus, sobre bandeja.'),
  peca('xicara-bordo', 'Xícara bordô', 'Xícara decorativa com pires de pérolas em tom vinho.'),
  peca('bomboniere-cristal', 'Bomboniere lapidada', 'Transparente e facetada, para doces, joias ou pequenas lembranças.'),
  peca('jarra-e-copos', 'Jarra e copos', 'Vidro com aplicações coloridas em tons de azul e verde.'),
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
