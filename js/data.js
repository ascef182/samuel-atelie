// Tudo o que a Samuel Ateliê edita fica neste arquivo.

export const SHOP = {
  name: 'Samuel Ateliê',
  whatsapp: '+55 35 99125-6609',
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
// PROVISÓRIO: preços. Conferir com o ateliê.
// Padrão do texto: nome com até 4 palavras; descrição em uma frase (o que é + detalhe ou uso).
// Todo cartão tem o mesmo botão, "PERSONALIZAR": as peças sem tipo abrem o campo livre.
const peca = (id, nome, descricao, extra = {}) => ({
  id, nome, descricao, preco: null, aPartirDe: false, foto: `assets/img/${id}.jpg`,
  cta: 'PERSONALIZAR →', tipo: null, ...extra,
});
const redonda = { tipo: 'resina', forma: 'redonda' };
const retangular = { tipo: 'resina', forma: 'retangular' };

export const PRODUCTS = [
  // Resina: quadros, bandejas e tampos
  peca('quadro-bodas', 'Quadro de bodas', 'Os nomes e a data do casal em resina, com folhas douradas e pérolas.', redonda),
  peca('bandeja-azul', 'Bandeja azul com flores', 'Flores naturais em resina azul profunda, com alças douradas.', retangular),
  peca('tampo-floral', 'Tampo floral', 'Rosas, margaridas e lavanda preservadas em resina, com borda dourada.', redonda),
  peca('bandeja-moldura', 'Bandeja moldura dourada', 'Flores lilás em resina cristal, emolduradas por arabescos dourados.', retangular),
  peca('bandeja-toucador', 'Bandeja de toucador', 'Flores em resina cristal para receber perfumes e pequenos cuidados.', redonda),
  peca('bandeja-marmore', 'Bandeja mármore e bronze', 'Resina branca com veios cor de bronze e alças douradas.', retangular),
  peca('porta-doces', 'Porta-doces', 'Três andares em resina branca com veios dourados, para festas e cafés.', redonda),
  peca('kit-lavabo-esmeralda', 'Kit lavabo esmeralda', 'Saboneteira lapidada e bandeja em verde profundo, com detalhe dourado.', retangular),
  // Vasos
  peca('vaso-rosto-lotus', 'Vaso rosto e lótus', 'Vaso de rosto sereno com cachepô em flor de lótus, sobre bandeja.'),
  peca('vaso-anel-perola', 'Vaso anel pérola', 'Anel de resina marmorizada com tubo de vidro para uma flor.'),
  peca('vaso-anel-turquesa', 'Vaso anel turquesa', 'Resina turquesa e branca com tubo de vidro para uma flor.'),
  peca('dupla-vasos-anel', 'Dupla de vasos anel', 'Um pérola e um turquesa, cada um com tubo de vidro para uma flor.'),
  peca('vaso-coracao', 'Vaso coração', 'Coração em resina vermelha com tubo de vidro para uma flor.'),
  peca('vaso-flor-coracao', 'Vaso flor', 'Flor em resina preta marmorizada, com coração vazado e tubo de vidro.'),
  peca('vasos-branco-dourado', 'Vasos branco e dourado', 'Um facetado branco e um canelado dourado, para flores secas.'),
  // Fé
  peca('nossa-senhora', 'Nossa Senhora', 'Imagem em branco liso, de linhas suaves, para o oratório ou a estante.'),
  peca('arranjo-bom-pastor', 'Arranjo Bom Pastor', 'Imagem em branco e dourado cercada de flores, uma peça de fé para o lar.'),
  peca('vela-sacra', 'Vela sacra', 'Vela pilar com relevo dourado e pedras brancas, para momentos de oração.'),
  // Mesa e presentes
  peca('pote-tampa', 'Pote com tampa', 'Resina branca e vermelha, para doces, algodão ou acessórios.'),
  peca('bomboniere-cristal', 'Bomboniere lapidada', 'Transparente e facetada, para doces, joias ou pequenas lembranças.'),
  peca('xicara-bordo', 'Xícara bordô', 'Xícara decorativa em tom vinho, com pires de pérolas.'),
  peca('jarra-e-copos', 'Jarra e copos', 'Vidro com aplicações coloridas em tons de azul e verde.'),
  peca('tabuleiro-xadrez', 'Tabuleiro de xadrez', 'Tabuleiro e peças em resina, nas cores que você escolher.'),
  peca('abridores', 'Abridores de garrafa', 'Com flores, folha de ouro ou efeito mármore, um presente útil e pessoal.'),
];

// Fotos e vídeo de cada lugar do site. Para usar uma foto sua, troque o valor por um caminho,
// por exemplo cartao1: 'assets/img/cartao-1.jpg'. Formatos no README.
// PROVISÓRIO: o vídeo e a foto da abertura ainda são do design original (mostram outra marca
// no rótulo da vela). Trocar antes de publicar.
const img = (file, w) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(
    `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/${file}`
  )}&w=${w}&q=85`;

export const MEDIA = {
  heroVideo: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261129_074232_e46c42af-f698-4426-8a68-ef2865859682.mp4', // ou null: o hero usa só a foto
  heroFoto: img('hf_20261129_074107_a654ec59-243b-4b13-8c7c-b5b5494e3a9b.png', 1600),
  cartao1: 'assets/img/quadro-bodas.jpg',
  cartao2: 'assets/img/bandeja-azul.jpg',
  cartao3: 'assets/img/tampo-floral.jpg',
  painelGrande: { src: 'assets/logo/logo-original.jpg', size: 'cover', pos: '50% 50%' }, // a arte original da logo
  painelPequeno: { src: 'assets/img/vaso-rosto-lotus.jpg', size: 'cover', pos: '50% 66%' },
};
