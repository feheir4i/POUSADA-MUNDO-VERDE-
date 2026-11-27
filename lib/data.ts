export const SITE_CONFIG = {
  siteUrl: "https://pousadamundoverde.com.br",
  brandName: "Pousada Mundo Verde",
  brandShort: "MUNDO VERDE",
  brandSubtitle: "Trancoso · Bahia",
  cityName: "Trancoso",
  timezone: "America/Bahia",
  companyName: "Pousada Mundo Verde — Trancoso, Bahia",
  companyEmail: "reservas@pousadamundoverde.com.br",
  dpoEmail: "privacidade@pousadamundoverde.com.br",
  companyLocation: "Rua do Telégrafo · A 200 m do Quadrado · Trancoso, Bahia",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Pousada+Mundo+Verde+Rua+do+Telegrafo+Trancoso+BA",
  footerDescription:
    "Pousada de gerência familiar em Trancoso cercada pela Mata Atlântica, com vista para o mar, café da manhã incluso e acesso plano ao Quadrado.",
  phoneDisplay: "(73) 98834-0165",
  whatsappNumber: "5573988340165",
  instagramUrl: "https://www.instagram.com/pousadamundoverde",
  instagramHandle: "@pousadamundoverde",
  year: "2026",
  cookieStorageKey: "pousada_mundo_verde_cookie_consent",
  splashStorageKey: "pousada_mundo_verde_splash_seen",
  enableSplash: true,
  logoPath: "/logo-icon.png",
  ogImagePath: "/images/hero-mundo-verde.webp",
  ogImageWidth: 1672,
  ogImageHeight: 941,
  host: {
    name: "Gerência Familiar · Pousada Mundo Verde",
    badgeText: "Booking.com Fantástico · Localização 9,9 para casais",
    ratingLabel: "Fantástico",
    rating: 9.3,
    bestRating: 10,
    reviewCount: 178,
  },
  seo: {
    title: "Pousada Mundo Verde Trancoso | Vista Mar a 200m do Quadrado",
    description:
      "Pousada familiar a 200 m do Quadrado em Trancoso (nota 9,3 no Booking). Suítes com varanda, piscina vista mar, café incluso e pets. Reserve direto no WhatsApp.",
    keywords: [
      "Pousada Mundo Verde Trancoso",
      "pousada a 200m do Quadrado Trancoso",
      "pousada com vista para o mar Trancoso",
      "bangalô vista mar Trancoso",
      "pousada pet friendly Trancoso Bahia",
      "pousada com estacionamento gratuito Trancoso",
    ],
    priceRange: "$$$$",
    paymentAccepted: "Visa, Mastercard, American Express, PIX, Transferência",
    schemaType: "LodgingBusiness",
  },
  hero: {
    badge: "Trancoso · A poucos passos do Quadrado",
    headlineLead: "Um refúgio",
    headlineSerif: "em meio à natureza",
    headlineTail: "",
    headline: "Um refúgio em meio à natureza",
    subheadline:
      "Suítes com varanda privativa, piscina vista mar, café da manhã incluso e ambiente pet-friendly.",
    primaryCtaLabel: "Consultar Datas no WhatsApp",
    primaryCtaHref: "#ambientes",
    secondaryCtaLabel: "Ver Acomodações",
    /** Deixe vazio ("") para usar foto estática com efeito Ken Burns suave; informe um .mp4 para vídeo em loop */
    videoUrl: "",
    posterUrl: "/images/hero-mundo-verde.webp",
    imageUrl: "/images/hero-mundo-verde.webp",
  },
  finale: {
    eyebrow: "",
    headlineLine1: "Seu descanso entre a mata",
    headlineLine2: "e o mar de Trancoso.",
    primaryCtaLabel: "Consultar Disponibilidade",
    secondaryCtaLabel: "Ver Acomodações",
    secondaryCtaHref: "#ambientes",
    imageUrl: "/images/hero-aerea.webp",
    imageAlt: "Vista aérea da piscina, deck e telhados da Pousada Mundo Verde cercados pela mata nativa em Trancoso",
  },
  whatsappMessages: {
    general:
      "Olá! Vim pelo site oficial da Pousada Mundo Verde e gostaria de consultar disponibilidade de datas e tarifas diretas.",
    faq: "Olá! Estava conferindo as informações da Pousada Mundo Verde e gostaria de tirar uma dúvida sobre a estadia.",
    legal:
      "Olá! Gostaria de falar sobre as condições de reserva, cancelamento ou política de privacidade da Pousada Mundo Verde.",
    notFound:
      "Olá! Acessei uma página indisponível no site da Pousada Mundo Verde e gostaria de falar com a recepção.",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_GENERAL_URL = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.general);
export const WHATSAPP_FAQ_URL = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.faq);
export const WHATSAPP_LEGAL_URL = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.legal);
export const WHATSAPP_NOT_FOUND_URL = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.notFound);

export const MANIFESTO_DATA = {
  eyebrow: "Gerência Familiar · A poucos passos do Quadrado e da Praia",
  leadBefore: "Situada em uma área ampla com vista panorâmica para o Oceano Atlântico, a Pousada Mundo Verde",
  leadAfter:
    "reúne o silêncio da mata nativa, varandas privativas com rede, piscina com bar, tapioca e beiju na hora, café servido o dia inteiro e acesso plano ao Quadrado histórico.",
};

export const ABOUT_SECTION = {
  eyebrow: "Quem Somos · Desde 2001",
  title: "Duas gerações cuidando do mesmo refúgio em Trancoso.",
  paragraphs: [
    "Nossa história começou em 2001, quando Lars Dalsgaard Thomsen transformou um terreno à beira da falésia em um refúgio em Trancoso. Na Rua do Telégrafo, a poucos passos do Quadrado, a pousada ocupa 16.000 m² de área preservada com vista para o Vale do Rio Trancoso e para o mar. Mesmo perto de tudo na vila, quem chega aqui encontra sossego e contato direto com a natureza.",
    "Hoje a gestão familiar segue na segunda geração, conduzida por Juliana Flor, Raoni e Laura. Entre as 20 suítes cercadas pelo verde, a ideia continua a mesma desde o primeiro dia: receber bem e deixar cada hóspede à vontade, como em casa, no ritmo tranquilo de Trancoso.",
  ],
  stats: [
    { value: "2001", label: "Fundada por Lars Dalsgaard Thomsen" },
    { value: "16.000 m²", label: "Área verde sobre o Vale do Rio Trancoso" },
    { value: "20 suítes", label: "Gestão familiar na 2ª geração" },
  ],
  ctaLabel: "Falar com a nossa equipe",
  addressNote: "Rua do Telégrafo · A 200 m do Quadrado",
  videoUrl: "/videos/quem-somos.mp4",
  videoPoster: "/images/mv/quem-somos-poster.webp",
  videoAlt: "Juliana Flor apresentando a Pousada Mundo Verde no jardim em Trancoso",
  videoBadge: "Apresentação",
  videoDuration: "0:47",
  videoCaptionTitle: "Conheça a pousada com a Juliana",
  videoCaptionSub: "Toque para assistir com som",
} as const;

export interface SpaceItem {
  id: string;
  index: string;
  title: string;
  context: string;
  summary: string;
  detail: string;
  tags: string[];
  galleryAspect?: "square" | "landscape" | "portrait";
  gallery: { src: string; alt: string }[];
  whatsappMessage: string;
}

export const SPACES_SECTION = {
  eyebrow: "Acomodações & Estrutura",
  title: "Suítes e bangalô cercados pelo verde, todos com varanda privativa.",
  subtitle:
    "De suítes acolhedoras para casais a bangalô vista mar e residência família com cozinha completa e churrasqueira.",
  items: [
    {
      id: "quarto-duplo",
      index: "01",
      title: "Quarto Duplo",
      context: "30 m² · 1 cama de casal · Vista mar, piscina e jardim",
      summary: "Entrada privativa, varanda térrea e acesso fácil à piscina",
      detail:
        "Acomodação aconchegante de 30 m² com 1 cama de casal, entrada privativa, varanda térrea com rede e móveis externos voltada para o mar, a piscina e o jardim. Conta com ar-condicionado, mosquiteiro, frigobar, cofre, TV tela plana a cabo e banheiro privativo com secador de cabelo.",
      tags: ["30 m²", "1 cama de casal", "Vista mar e piscina", "Varanda térrea", "Entrada privativa"],
      galleryAspect: "landscape" as const,
      gallery: [
        {
          src: "/images/mv/duplo-vista-mar.webp",
          alt: "Vista externa da piscina e do mar de Trancoso a partir da área do Quarto Duplo",
        },
        {
          src: "/images/mv/suite-duplo-cama.webp",
          alt: "Cama de casal com dossel branco junto à janela cercada de verde no Quarto Duplo",
        },
        {
          src: "/images/mv/suite-deluxe-banheiro.webp",
          alt: "Banheiro privativo amplo com bancada de granito e chuveiro no Quarto Duplo",
        },
      ],
      whatsappMessage:
        "Olá! Gostaria de consultar disponibilidade e tarifa direta do Quarto Duplo (30 m²) na Pousada Mundo Verde.",
    },
    {
      id: "suite-standard",
      index: "02",
      title: "Suíte Standard",
      context: "42 m² · 1 cama de casal grande · Terraço vista mar",
      summary: "Mais espaço interno, sofá, terraço com vista do mar e piscina",
      detail:
        "Suíte privativa de 42 m² com 1 cama de casal grande, área de estar com sofá e terraço amplo com vista para o mar, a piscina e o jardim. Equipada com entrada privativa, ar-condicionado, mosquiteiro, cofre, frigobar/geladeira, TV tela plana a cabo e banheiro com secador de cabelo.",
      tags: ["42 m²", "Cama de casal grande", "Terraço vista mar", "Área de estar", "Frigobar e cofre"],
      galleryAspect: "landscape" as const,
      gallery: [
        {
          src: "/images/mv/piscina-varanda-mar.webp",
          alt: "Varanda privativa da Suíte Standard com mesinha e vista aberta para a mata e o mar",
        },
        {
          src: "/images/mv/suite-standard-fachada.webp",
          alt: "Fachada das Suítes Standard em estilo baiano com varandas de madeira e redes",
        },
        {
          src: "/images/mv/suite-jardim-estar.webp",
          alt: "Ambiente interno acolhedor com estar e artesanato baiano na Suíte Standard",
        },
      ],
      whatsappMessage:
        "Olá! Gostaria de consultar disponibilidade e valores da Suíte Standard (42 m²) na Pousada Mundo Verde.",
    },
    {
      id: "quarto-quadruplo-standard",
      index: "03",
      title: "Quarto Quádruplo Standard",
      context: "46 m² · 1 casal grande + 2 solteiro · Até 4 hóspedes",
      summary: "Ideal para famílias e amigos, com terraço vista mar e jardim",
      detail:
        "Quarto amplo de 46 m² com 1 cama de casal grande e 2 camas de solteiro (3 camas ao todo), entrada privativa e terraço voltado para o mar e o jardim. Inclui ar-condicionado, mosquiteiro, cofre, frigobar/geladeira, TV tela plana a cabo e banheiro privativo completo.",
      tags: ["46 m²", "Até 4 hóspedes", "3 camas (1 casal + 2 solteiro)", "Vista mar e jardim", "Entrada privativa"],
      galleryAspect: "portrait" as const,
      gallery: [
        {
          src: "/images/mv/quadruplo-vista-mar.webp",
          alt: "Vista panorâmica aberta para o vale verde e o mar de Trancoso",
        },
        {
          src: "/images/mv/quadruplo-fachada.webp",
          alt: "Fachada baiana com varandas, redes e caminho de pedras no jardim",
        },
        {
          src: "/images/mv/bangalo-rede.webp",
          alt: "Varanda com rede voltada para a mata nativa e o horizonte",
        },
      ],
      whatsappMessage:
        "Olá! Gostaria de consultar disponibilidade do Quarto Quádruplo Standard (46 m²) na Pousada Mundo Verde.",
    },
    {
      id: "suite-deluxe",
      index: "04",
      title: "Suíte Deluxe",
      context: "60 m² · Cama extragrande (> 2 m) · Vista jardim e piscina",
      summary: "Espaçosa com sala integrada, cafeteira/chaleira e bancada dupla",
      detail:
        "Nossa suíte mais procurada por casais: 60 m² com 1 cama de casal extragrande (acima de 2 metros), sala de estar com sofá, área para refeições, camarim, comodidades para preparar chá e café, amplo frigobar, TV a cabo, banheiro com bancada dupla e varanda térrea voltada para o jardim e a piscina.",
      tags: ["60 m²", "Cama extragrande (> 2 m)", "Cafeteira e chaleira", "Sala e camarim", "Vista piscina e jardim"],
      galleryAspect: "landscape" as const,
      gallery: [
        {
          src: "/images/mv/suite-deluxe-fachada.webp",
          alt: "Fachada e varanda da Suíte Deluxe cercadas por palmeiras e jardim",
        },
        {
          src: "/images/mv/suite-deluxe-cama.webp",
          alt: "Cama extragrande com dossel branco e decoração acolhedora na Suíte Deluxe",
        },
        {
          src: "/images/mv/suite-deluxe-sala.webp",
          alt: "Sala de estar ampla com poltronas de fibra natural integrada à Suíte Deluxe",
        },
      ],
      whatsappMessage:
        "Olá! Gostaria de consultar disponibilidade e tarifas da Suíte Deluxe (60 m²) na Pousada Mundo Verde.",
    },
    {
      id: "suite-2-quartos",
      index: "05",
      title: "Suíte de 2 Quartos",
      context: "64 m² · 2 quartos + sala (4 camas + sofá-cama) · Térreo",
      summary: "Quarto casal + quarto duplo + sala com sofá-cama no térreo",
      detail:
        "Unidade inteira localizada no térreo com 64 m² e entrada privativa: Quarto 1 com 1 cama de casal grande, Quarto 2 com 2 camas de solteiro e sala com sofá-cama, além de varanda térrea com rede e terraço voltado para o jardim. Perfeita para famílias que querem conviver com privacidade.",
      tags: ["64 m²", "2 quartos + sala", "4 camas + sofá-cama", "Unidade térrea", "Varanda com rede"],
      galleryAspect: "portrait" as const,
      gallery: [
        {
          src: "/images/mv/suite-2q-jardim.webp",
          alt: "Área externa arborizada e jardim privativo da Suíte de 2 Quartos",
        },
        {
          src: "/images/mv/suite-2q-jantar.webp",
          alt: "Ambiente interno com arcos e mesa de jantar da Suíte de 2 Quartos",
        },
        {
          src: "/images/mv/suite-2q-estar.webp",
          alt: "Sala de estar privativa com TV e janelas para o jardim",
        },
      ],
      whatsappMessage:
        "Olá! Gostaria de consultar disponibilidade da Suíte de 2 Quartos (64 m²) na Pousada Mundo Verde.",
    },
    {
      id: "bangalo-vista-mar",
      index: "06",
      title: "Bangalô com Vista para o Mar",
      context: "80 m² · Bangalô inteiro · Quarto e sala separados",
      summary: "Exclusividade total com cama extragrande, sala independente e vista mar",
      detail:
        "Bangalô privativo inteiro de 80 m² com 1 quarto separado (cama de casal extragrande > 2 m), sala de estar independente, área de refeições, camarim, cafeteira/chaleira, frigobar/geladeira, ar-condicionado e varanda ampla com rede e vista privilegiada para o mar, a piscina e o jardim.",
      tags: ["80 m²", "Bangalô inteiro", "Quarto + sala separados", "Cama extragrande", "Vista mar e piscina"],
      galleryAspect: "landscape" as const,
      gallery: [
        {
          src: "/images/mv/suite-jardim-varanda.webp",
          alt: "Varanda privativa de madeira com rede aberta para o verde no Bangalô com Vista para o Mar",
        },
        {
          src: "/images/mv/suite-jardim-quarto.webp",
          alt: "Quarto privativo do Bangalô com cama de casal de dossel e poltrona de vime",
        },
        {
          src: "/images/mv/suite-jardim-banheiro.webp",
          alt: "Banheiro artesanal do Bangalô com bancada em madeira maciça e jardim interno",
        },
      ],
      whatsappMessage:
        "Olá! Gostaria de consultar disponibilidade e valores do Bangalô com Vista para o Mar (80 m²) na Pousada Mundo Verde.",
    },
    {
      id: "suite-familia-deluxe",
      index: "07",
      title: "Suíte Família Deluxe",
      context: "160 m² · 2 banheiros · Cozinha completa e churrasqueira",
      summary: "1 cama casal grande + 3 solteiro · Lava-louças, forno, cooktop e jardim",
      detail:
        "Nossa maior acomodação: 160 m² com 1 cama de casal grande, 3 camas de solteiro (4 camas), 2 banheiros completos, mezanino de madeira, terraço/varanda térrea voltada para o jardim, churrasqueira privativa e cozinha equipada com geladeira, cooktop, forno, micro-ondas, torradeira, cafeteira e máquina de lavar louça.",
      tags: ["160 m²", "2 banheiros", "Cozinha completa + lava-louças", "Churrasqueira privativa", "4 camas"],
      galleryAspect: "portrait" as const,
      gallery: [
        {
          src: "/images/mv/chale-fachada.webp",
          alt: "Fachada iluminada cercada por palmeiras da Suíte Família Deluxe de 160 m²",
        },
        {
          src: "/images/mv/chale-mezanino.webp",
          alt: "Mezanino superior em madeira sob telhado colonial da Suíte Família Deluxe",
        },
        {
          src: "/images/mv/chale-churrasqueira.webp",
          alt: "Área gourmet coberta com churrasqueira privativa da Suíte Família Deluxe",
        },
      ],
      whatsappMessage:
        "Olá! Gostaria de consultar disponibilidade e tarifas da Suíte Família Deluxe (160 m²) na Pousada Mundo Verde.",
    },
    {
      id: "gastronomia-comodidades",
      index: "08",
      title: "Café, Bar da Piscina & Comodidades",
      context: "Incluso na diária · Estacionamento grátis · Pet-friendly",
      summary: "Tapioca, beiju, opções glúten-free, café o dia inteiro, massagem e transfer",
      detail:
        "Buffet continental com opções sem glúten e especialidades baianas na hora (tapioca, beiju, cuscuz, omeletes, frutas da estação e bolos caseiros), além de café nacional o dia inteiro e chá com bolo à tarde. A estrutura ainda inclui bar da piscina, estacionamento privativo gratuito, Wi-Fi, serviços de massagem, transfer aeroporto sob consulta e política pet-friendly.",
      tags: ["Café continental & glúten-free", "Bar da piscina", "Estacionamento grátis", "Massagem & Transfer", "Aceita pets"],
      galleryAspect: "landscape" as const,
      gallery: [
        {
          src: "/images/mv/cafe-vista-mar.webp",
          alt: "Mesa de café da manhã de frente para a piscina e o mar de Trancoso",
        },
        {
          src: "/images/mv/cafe-tapioca-suco.webp",
          alt: "Tapiocas preparadas na hora, sucos naturais e acompanhamentos artesanais",
        },
        {
          src: "/images/mv/cafe-mesa-artesanal.webp",
          alt: "Buffet de café da manhã com bolos caseiros, tortas, pães e queijos",
        },
      ],
      whatsappMessage:
        "Olá! Gostaria de consultar datas e saber mais sobre o café da manhã, transfer e estrutura da Pousada Mundo Verde.",
    },
  ] as SpaceItem[],
};

export interface ShowcaseCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  badge: string;
  image: string;
  objectPosition?: string;
}

export const SHOWCASE_SECTION = {
  eyebrow: "Galeria da Pousada",
  title: "Cada canto pensado para viver Trancoso no ritmo da natureza.",
  nextCardTitle: "Garanta suas datas direto com a pousada.",
  nextCardText:
    "Informe as datas de entrada, saída, categoria desejada e número de hóspedes no WhatsApp para receber a melhor condição direta.",
  nextCardCta: "Consultar no WhatsApp",
  items: [
    {
      id: "pergolado-piscina",
      tag: "Área Externa · Lazer",
      title: "Pergolado de madeira à beira da piscina sob o flamboyant",
      description:
        "Espaço sombreado com futons e almofadas em frente à água cristalina, rodeado por vasos de barro, palmeiras e flores.",
      badge: "Piscina",
      image: "/images/mv/galeria-pergolado-piscina.webp",
      objectPosition: "center center",
    },
    {
      id: "coqueiro-fachada",
      tag: "Arquitetura · Natureza",
      title: "Arquitetura baiana entre palmeiras e flores tropicais",
      description:
        "Telhado colonial, madeira natural e paredes claras integradas ao verde exuberante da Mata Atlântica.",
      badge: "Arquitetura",
      image: "/images/mv/galeria-coqueiro-fachada.webp",
      objectPosition: "center center",
    },
    {
      id: "jardim-caminho",
      tag: "Jardim · Tranquilidade",
      title: "Caminho de pedras no jardim até a área da piscina",
      description:
        "Trilhas sombreadas cercadas por folhagens tropicais conectam as acomodações à piscina e ao pergolado.",
      badge: "Jardim",
      image: "/images/mv/galeria-jardim-caminho.webp",
      objectPosition: "center center",
    },
    {
      id: "lounge-pergolado",
      tag: "Descanso · Conforto",
      title: "Lounge no pergolado para desacelerar após a praia",
      description:
        "Almofadas em tons terrosos e iluminação suave para curtir um drink do bar da piscina ou o chá da tarde.",
      badge: "Lounge",
      image: "/images/mv/galeria-lounge-pergolado.webp",
      objectPosition: "center center",
    },
    {
      id: "deck-mata",
      tag: "Vista Mata · Silêncio",
      title: "Deck elevado de madeira voltado para a mata preservada",
      description:
        "Espreguiçadeiras ao ar livre de frente para o vale verde, onde o único som é o canto dos pássaros e o vento no mar.",
      badge: "Natureza",
      image: "/images/mv/galeria-deck-mata.webp",
      objectPosition: "center center",
    },
    {
      id: "espreguicadeiras-mata",
      tag: "Área Externa · Sombra",
      title: "Espreguiçadeiras sob a copa das árvores nativas",
      description:
        "Sombra natural o dia inteiro para descansar sem pressa entre um mergulho e um passeio pelo Quadrado.",
      badge: "Refúgio",
      image: "/images/mv/galeria-espreguicadeiras-mata.webp",
      objectPosition: "center center",
    },
    {
      id: "cafe-completo",
      tag: "Gastronomia · Manhã",
      title: "Mesa farta de frutas, bolos caseiros e café fresco",
      description:
        "Buffet continental com opções sem glúten, tapioca e beiju feitos na hora antes de seguir para as praias.",
      badge: "Café da Manhã",
      image: "/images/mv/galeria-cafe-completo.webp",
      objectPosition: "center center",
    },
    {
      id: "praias-trancoso",
      tag: "Localização · Nota 9,7",
      title: "A 200 m do Quadrado e 10 minutos a pé da praia",
      description:
        "Trajeto plano até o Quadrado histórico, praia de areias brancas a poucos minutos a pé e 10 min de carro do Aeroporto Terra Vista.",
      badge: "Trancoso",
      image: "/images/mv/galeria-praias-trancoso.webp",
      objectPosition: "center center",
    },
  ] satisfies ShowcaseCard[],
};

export const RATING_BREAKDOWN = [
  { label: "Localização", score: "9,7" },
  { label: "Funcionários", score: "9,6" },
  { label: "Limpeza", score: "9,5" },
  { label: "Comodidades", score: "9,3" },
  { label: "Conforto", score: "9,3" },
  { label: "Custo-benefício", score: "8,9" },
] as const;

export const TESTIMONIALS_DATA = [
  {
    id: "rev-matheus",
    quote:
      "Uma das melhores pousadas que já ficamos na vida. Só escutávamos o cantar dos pássaros e as ondas do mar ao fundo. O nome Mundo Verde faz jus ao que oferece, a poucos metros do Quadrado.",
    author: "Matheus · Brasil",
    context: "Booking.com · Hospedou-se em jul/2024",
    highlight: "Nota 10 / 10",
  },
  {
    id: "rev-juliana",
    quote:
      "Lugar lindo, silencioso, cercado de verde e pertinho do Quadrado, sem morros para chegar. O cuscuz, omeletes, tapiocas e bolos são incríveis — e voltar dos passeios encontrando café, chá e bolo fresquinho no pôr do sol é inesquecível.",
    author: "Juliana · Brasil",
    context: "Booking.com · Hospedou-se em jul/2024",
    highlight: "Nota 10 / 10",
  },
  {
    id: "rev-jennifer",
    quote:
      "Quarto Deluxe com decoração aconchegante, rústica e de muito bom gosto, cama superconfortável e varanda com rede e vista para o jardim, a piscina e a mata exuberante. Pertíssimo do Quadrado e silencioso.",
    author: "Jennifer · Brasil",
    context: "Booking.com · Hospedou-se em jul/2024",
    highlight: "Nota 10 / 10",
  },
  {
    id: "rev-ana",
    quote:
      "Tudo foi perfeito. Quarto amplo com dois chuveiros, duas pias e jardim de inverno, tudo super limpo, café da manhã delicioso, piscina maravilhosa e vista de tirar o fôlego. Equipe gentil que fez tudo dar certo.",
    author: "Ana · Brasil",
    context: "Booking.com · Hospedou-se em jul/2024",
    highlight: "Nota 10 / 10",
  },
  {
    id: "rev-marcia",
    quote:
      "Mundo Verde é mais que uma hospedagem, é aconchego e tranquilidade. Tudo funciona em perfeita sintonia, da recepção ao jardim, com uma vista maravilhosa para a mata e para o mar.",
    author: "Marcia GF",
    context: "Google · Férias em casal",
    highlight: "Google 5 / 5",
  },
  {
    id: "rev-bruna",
    quote:
      "Atendimento excelente, quarto confortável, tudo bem limpo e organizado. Piscina com linda vista do mar e, além do café da manhã delicioso, no final da tarde tem bolinho, bolachas e chá.",
    author: "Bruna Gilioli Dall Astra",
    context: "Google · Quartos, Serviço e Localização 5,0",
    highlight: "Google 5 / 5",
  },
  {
    id: "rev-larissa",
    quote:
      "A pousada é muito bem localizada, perto do Quadrado e rodeada por área verde. O café da manhã é uma delícia, os funcionários são muito agradáveis e gentis e tudo é muito limpo. Já queremos voltar.",
    author: "Larissa · Suíça",
    context: "Booking.com · Hospedou-se em ago/2024",
    highlight: "Nota 10 / 10",
  },
  {
    id: "rev-pereira",
    quote:
      "Pousada em meio à mata, quarto sensacional e muito aconchegante. Piscina ampla com vista deslumbrante, café da manhã muito bom e atendimento diferenciado. O único ponto negativo foi não poder ficar mais tempo.",
    author: "Pereira · Brasil",
    context: "Booking.com · Hospedou-se em mai/2024",
    highlight: "Nota 10 / 10",
  },
] as const;

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_SECTION_COPY = {
  badge: "Regras da Casa & Dúvidas Frequentes",
  title: "Tudo claro antes de arrumar as malas para Trancoso.",
  subtitle:
    "As tarifas variam conforme a temporada e a categoria escolhida. Chame no WhatsApp informando suas datas e número de hóspedes para receber a melhor condição direta.",
  bottomCta: "Falar no WhatsApp",
};

export const FAQ_DATA: FAQItem[] = [
  {
    question: "Qual a distância até o Quadrado, a praia e os aeroportos?",
    answer:
      "Estamos a apenas 200 metros planos da histórica Praça do Quadrado (sem morros) e a cerca de 10 minutos a pé de uma praia de areias brancas. A pousada fica a 10 minutos de carro do Aeroporto Terra Vista e a 25 km ao sul de Porto Seguro — com estacionamento privativo gratuito no local e opção de transfer sob consulta.",
  },
  {
    question: "Quais são os horários de check-in e check-out?",
    answer:
      "A entrada (check-in) acontece das 14h00 às 22h00 — pedimos apenas que informe seu horário estimado de chegada com antecedência. A saída (check-out) ocorre das 07h00 às 12h00.",
  },
  {
    question: "O café da manhã e as comodidades estão inclusos?",
    answer:
      "Sim. Oferecemos café da manhã continental/buffet com opções sem glúten e especialidades baianas como tapioca, beiju, frutas da estação, pães e bolos caseiros, além de café nacional servido o dia inteiro e chá com bolo à tarde. Você também conta com piscina panorâmica com bar, Wi-Fi gratuito, estacionamento privativo gratuito e serviços de massagem sob agendamento.",
  },
  {
    question: "Como funciona a política para crianças, berços e camas extras?",
    answer:
      "Crianças de qualquer idade são muito bem-vindas (a partir de 12 anos são cobradas como adultos). Para bebês de 0 a 2 anos, disponibilizamos berço grátis mediante pedido prévio. Camas extras mediante pedido e disponibilidade têm tarifa adicional de R$ 99/diária (4 a 11 anos) e R$ 198/diária (12 a 16 anos).",
  },
  {
    question: "A Pousada Mundo Verde aceita pets? É permitido fumar?",
    answer:
      "Sim, somos pet-friendly e pets são permitidos (custos adicionais podem ser aplicados — confirme os detalhes pelo WhatsApp). Todas as acomodações são 100% para não fumantes.",
  },
  {
    question: "Quais formas de pagamento e regras de cancelamento são aceitas?",
    answer:
      "Aceitamos cartões Visa, Mastercard e American Express, além de PIX e transferência na reserva direta pelo WhatsApp (dinheiro em espécie não é aceito na propriedade). Em conformidade com o CDC, reservas à distância contam com cancelamento gratuito em até 7 dias, e todas as condições da tarifa são enviadas por escrito antes da confirmação.",
  },
];

export const FOOTER_INFO_ITEMS = [
  { label: "A 200 m planos do Quadrado · 10 min a pé da praia", accent: "primary" as const },
  { label: "Nota 9,3 no Booking.com (178 avaliações · 9,9 para casais)", accent: "secondary" as const },
  { label: "Estacionamento gratuito · Café da manhã · Pet-friendly", accent: "primary" as const },
  { label: "Política e Privacidade", accent: "secondary" as const, opensLegal: "privacidade" as const },
];
