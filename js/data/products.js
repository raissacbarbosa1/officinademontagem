// Catálogo de produtos da vitrine.
//
// REGRA CRÍTICA: 1 produto = 1 entidade, mesmo que tenha várias fotos.
// Nunca crie uma entrada nova para uma foto adicional do mesmo item — em vez
// disso, adicione o caminho da imagem ao array `images` do produto existente.
//
// Estes itens foram montados a partir do ensaio fotográfico fornecido em
// "LANDING PAGE - OFFI" (25/08/2026): cada entrada usa apenas fotos que
// mostram claramente a mesma peça física (mesma modelo, mesmo cenário,
// mesmo take) agrupadas juntas; peças diferentes viram produtos diferentes,
// mesmo quando fotografadas na mesma sessão. Nomes são descritivos
// (provisórios) — substitua por nome/preço/descrição oficiais quando tiver o
// catálogo real.
//
// Categorias disponíveis no filtro (uma categoria pode ficar sem produtos
// até que fotos daquele tipo sejam adicionadas — a vitrine trata isso com um
// estado vazio, sem inventar itens).
const categories = ["Colares", "Brincos", "Pulseiras", "Acessórios", "Novidades"];

// Rótulo singular exibido no card/modal/mensagem de WhatsApp no lugar do nome
// do produto (a OFFI optou por não nomear as peças publicamente).
const categorySingular = {
  Colares: "Colar",
  Brincos: "Brinco",
  Pulseiras: "Pulseira",
  Acessórios: "Bolsa",
};

const products = [
  {
    id: "produto-001",
    name: "Colar Botões Prata",
    category: "Colares",
    images: [
      "./assets/images/products/colar-botoes-prata-1.jpg",
      "./assets/images/style/style-marcante.jpg",
    ],
    description: "Discos texturizados em camadas, acabamento fosco prateado.",
    isNew: true,
  },
  {
    id: "produto-002",
    name: "Colar Coral e Turquesa com Estrela-do-mar",
    category: "Colares",
    images: [
      "./assets/images/products/colar-turquesa-estrela-1.jpg",
      "./assets/images/products/colar-turquesa-estrela-2.jpg",
    ],
    description: "Cordão em turquesa e coral, pingente estrela-do-mar.",
    isNew: false,
  },
  {
    id: "produto-003",
    name: "Colar Charme Pintado à Mão",
    category: "Colares",
    images: [
      "./assets/images/products/colar-pintado-1.jpg",
      "./assets/images/products/colar-pintado-2.jpg",
    ],
    description: "Pingentes esmaltados e pintados à mão, motivos florais.",
    isNew: true,
  },
  {
    id: "produto-004",
    name: "Colar Pyrite Facetado",
    category: "Colares",
    images: ["./assets/images/products/colar-pyrite.jpg"],
    description: "Pedras facetadas em camadas duplas, brilho natural da pirita.",
    isNew: false,
  },
  {
    id: "produto-005",
    name: "Colar Franjas Douradas",
    category: "Colares",
    images: ["./assets/images/products/colar-franjas-douradas.jpg"],
    description: "Franjas em folhas douradas, caimento fluido em camadas.",
    isNew: false,
  },
  {
    id: "produto-006",
    name: "Colar Corações Boho",
    category: "Colares",
    images: ["./assets/images/products/colar-coracoes.jpg"],
    description: "Cordão trançado com pingentes de coração em metal envelhecido.",
    isNew: false,
  },
  {
    id: "produto-007",
    name: "Colar Turquesa com Coral",
    category: "Colares",
    images: ["./assets/images/products/colar-turquesa-coral.jpg"],
    description: "Pedras turquesa naturais com detalhes em coral e madeira.",
    isNew: false,
  },
  {
    id: "produto-008",
    name: "Brincos Franjas Cristal",
    category: "Brincos",
    images: ["./assets/images/products/brincos-franjas.jpg"],
    description: "Franjas de cristal com base em resina bicolor.",
    isNew: false,
  },
  {
    id: "produto-009",
    name: "Brincos Flor Esmaltada",
    category: "Brincos",
    images: ["./assets/images/products/brincos-flor.jpg"],
    description: "Flor esmaltada em tons contrastantes, fecho de pressão.",
    isNew: false,
  },
  {
    id: "produto-010",
    name: "Brincos Botão Dourado",
    category: "Brincos",
    images: ["./assets/images/products/brincos-botao-dourado.jpg"],
    description: "Botão liso em metal dourado, uso diário.",
    isNew: false,
  },
  {
    id: "produto-011",
    name: "Conjunto Pulseiras Tartaruga",
    category: "Pulseiras",
    images: ["./assets/images/products/pulseiras-tartaruga.jpg"],
    description: "Braceletes em resina efeito tartaruga, para empilhar.",
    isNew: true,
  },
  {
    id: "produto-012",
    name: "Pulseiras Branco e Dourado",
    category: "Pulseiras",
    images: ["./assets/images/products/pulseiras-branco-dourado.jpg"],
    description: "Dupla de braceletes em resina branca com detalhes dourados.",
    isNew: false,
  },
  {
    id: "produto-013",
    name: "Bolsa Crochê Dourada",
    category: "Acessórios",
    images: [
      "./assets/images/products/bolsa-croche-dourada-1.jpg",
      "./assets/images/products/bolsa-croche-dourada-2.jpg",
    ],
    description: "Bolsa de crochê metalizado, alças duplas, forro interno.",
    isNew: true,
  },
  {
    id: "produto-014",
    name: "Bolsas Miçangas de Madeira",
    category: "Acessórios",
    images: ["./assets/images/products/bolsas-micangas-madeira.jpg"],
    description: "Bolsas artesanais em miçanga de madeira, disponíveis em tons variados.",
    isNew: false,
  },
  {
    id: "produto-015",
    name: "Bolsa Palha Redonda",
    category: "Acessórios",
    images: ["./assets/images/products/bolsa-palha-redonda.jpg"],
    description: "Palha trançada à mão com alça de bambu.",
    isNew: false,
  },
];
