/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TODO O CONTEÚDO DO SITE FICA AQUI.
 *
 *  Para entregar a um cliente real, troque textos, fotos e contatos neste
 *  arquivo. Nenhum componente tem texto fixo.
 *
 *  ATENÇÃO: os projetos, a equipe e os números das fichas técnicas (área, ano)
 *  são EXEMPLOS FICTÍCIOS para demonstração. Troque todos antes de publicar
 *  para um cliente real, e então desligue `demo.showNotice`.
 *
 *  Campos de contato vazios ("") simplesmente não aparecem no site.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ───────────── Tipos ───────────── */

export type Category = "residencial" | "interiores";

export interface Photo {
  /** URL do Unsplash sem parâmetros (https://images.unsplash.com/photo-...) ou caminho local, ex.: "/fotos/casa.webp" */
  src: string;
  /** Proporção original (só a razão importa): reserva o espaço e a página não "pula" ao carregar */
  width: number;
  height: number;
  /** Texto alternativo: descreva o que aparece na foto */
  alt: string;
  /** Crédito do fotógrafo (aparece na ficha técnica). Vazio = sem crédito. */
  credit: string;
}

export interface Project {
  /** Endereço da página: /projetos/<slug> (só letras minúsculas, números e hífen) */
  slug: string;
  title: string;
  category: Category;
  /** Bairro ou praia */
  place: string;
  city: string;
  year: string;
  /** Área construída ou reformada, como texto (ex.: "320 m²") */
  area: string;
  scope: string;
  status: string;
  /** Uma frase que resume o projeto (aparece na lista e no topo da página) */
  summary: string;
  /** Texto curto, em parágrafos */
  text: string[];
  /** Foto de capa (a da veneziana) */
  cover: Photo;
  /** Capa alternativa para celular, em pé (opcional) */
  coverMobile?: Photo;
  /** Demais fotos da galeria, na ordem em que aparecem */
  gallery: Photo[];
  /** Texto e descrição para Google e compartilhamento */
  seoDescription: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Foto opcional (retrato). Sem foto, o nome aparece sozinho. */
  photo?: Photo;
}

export interface Step {
  title: string;
  happens: string;
  receives: string;
}

export interface PageSeo {
  /** Título da aba e do Google (até ~60 caracteres) */
  title: string;
  /** Descrição do Google (até ~155 caracteres) */
  description: string;
  /** Foto usada no compartilhamento (WhatsApp, redes) */
  ogImage: Photo;
}

/* ───────────── Helpers de foto ───────────── */

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;
const photo = (id: string, width: number, height: number, alt: string, credit: string): Photo => ({
  src: unsplash(id),
  width,
  height,
  alt,
  credit,
});

/* ───────────── Site e contato ───────────── */

export const site = {
  /** Endereço final do site, sem barra no fim. Usado em canonical, sitemap e Open Graph. */
  url: "https://atelier-mares.vercel.app",
  lang: "pt-BR",
  locale: "pt_BR",
};

export const business = {
  name: "Atelier Marés Arquitetura",
  shortName: "Atelier Marés",
  description: "Escritório de arquitetura e interiores em Florianópolis. Casas, casas de praia e apartamentos no litoral de Santa Catarina.",
  city: "Florianópolis",
  state: "SC",
  region: "Atendemos em Florianópolis e no litoral de Santa Catarina.",
  /** Só números, com DDI e DDD. Ex.: "5548999999999". Vazio = o WhatsApp abre para a pessoa escolher o contato. */
  whatsapp: "5531993628211",
  /** Ex.: "contato@seuescritorio.com.br". Vazio = não aparece. */
  email: "",
  /** Endereço completo do perfil. Ex.: "https://instagram.com/seuescritorio". Vazio = não aparece. */
  instagram: "",
  instagramHandle: "",
};

export const demo = {
  /** Mostra no rodapé o aviso de que projetos e equipe são fictícios. Desligue ao entregar com conteúdo real. */
  showNotice: true,
  notice: "Projetos, equipe e fichas técnicas são fictícios, para demonstração. Fotos: Unsplash.",
  /** Linha abaixo da ficha técnica de cada projeto */
  projectNote: "Projeto de exemplo, para demonstração.",
  /** Linha abaixo do título "Equipe" */
  teamNote: "Equipe de exemplo, para demonstração.",
  /** Mostrado no formulário quando não há número de WhatsApp cadastrado */
  whatsappNote:
    "Neste demo não há número cadastrado, então o WhatsApp pede para escolher o contato. No site do escritório, a conversa abre direto com ele.",
};

export const credits = {
  label: "Site desenvolvido por Vitor Otávio",
  url: "https://portfolio.vitorotavio.workers.dev",
};

/* ───────────── Navegação e textos de interface ───────────── */

export const nav = [
  { to: "/projetos", label: "Projetos" },
  { to: "/escritorio", label: "Escritório" },
  { to: "/processo", label: "Processo" },
  { to: "/contato", label: "Contato" },
];

export const ui = {
  skipToContent: "Pular para o conteúdo",
  homeLabel: "Atelier Marés, página inicial",
  menuOpen: "Menu",
  menuClose: "Fechar",
  menuTitle: "Navegação",
  whatsappFloating: "Falar com o escritório pelo WhatsApp",
  whatsappLink: "WhatsApp",
  emailLabel: "E-mail",
  instagramLabel: "Instagram",
  footerNavTitle: "Páginas",
  footerContactTitle: "Contato",
  rights: "Atelier Marés Arquitetura",
  categories: { residencial: "Residencial", interiores: "Interiores" } as Record<Category, string>,
};

/** Mensagem padrão do botão de WhatsApp */
export const whatsappMessages = {
  general: "Olá, Atelier Marés. Vi o site e quero conversar sobre um projeto.",
  project: "Olá, Atelier Marés. Vi o projeto {projeto} no site e quero conversar sobre um projeto parecido.",
};

/* ───────────── Fotos avulsas ───────────── */

export const photos = {
  studioLight: photo(
    "1796152511499-2ce1a969dbec",
    400,
    500,
    "Faixas de luz do sol atravessando uma veneziana e desenhando listras numa parede de textura clara.",
    "Alef Morais",
  ),
  palmShadow: photo(
    "1796152511557-89c275792861",
    400,
    500,
    "Sombra de folhas de palmeira sobre uma superfície de madeira clara.",
    "Alef Morais",
  ),
  slattedLight: photo(
    "1794135334749-63a0b6f799c1",
    400,
    600,
    "Luz do sol passando por uma veneziana e desenhando faixas sobre um painel de madeira.",
    "Aleksandrs Zeltisevs",
  ),
};

/* ───────────── Projetos (EXEMPLOS FICTÍCIOS) ───────────── */

export const projects: Project[] = [
  {
    slug: "casa-do-ribeirao",
    title: "Casa do Ribeirão",
    category: "residencial",
    place: "Ribeirão da Ilha",
    city: "Florianópolis",
    year: "2024",
    area: "320 m²",
    scope: "Arquitetura e interiores",
    status: "Concluído",
    summary: "Uma casa de dois pavimentos com um brise de madeira que filtra o sol da tarde.",
    text: [
      "O terreno fica numa encosta suave voltada para a baía sul, com vista para o continente e sol forte à tarde. A casa se organiza em dois volumes: embaixo, a base de pedra com as áreas sociais abertas para o jardim; em cima, os quartos protegidos por um brise de madeira.",
      "O brise é a veneziana da casa. Fechado, segura o calor do poente; aberto, deixa a vista inteira entrar nos quartos. A base usa pedra da região, e a madeira recebeu acabamento natural, sem verniz.",
      "Nos detalhes, a mesma economia: ripas com frestas que deixam passar luz e vento, pedra assentada em fiadas horizontais e esquadrias escuras.",
    ],
    cover: photo(
      "1766603636562-531bb3e1dda8",
      400,
      171,
      "Casa de dois pavimentos com base de pedra e pavimento superior fechado por brise de madeira, sob céu azul, com palmeiras e gramado na frente.",
      "Alef Morais",
    ),
    coverMobile: photo(
      "1766603636483-84b2a2b8ee89",
      400,
      500,
      "Vista lateral da casa com cobertura de madeira em balanço, brise de madeira no pavimento superior e gramado em declive.",
      "Alef Morais",
    ),
    gallery: [
      photo(
        "1796152511605-11bcea08f399",
        400,
        500,
        "Pilar de pedra ao lado de parede de ripas de madeira, sob o forro de madeira escura do beiral.",
        "Alef Morais",
      ),
      photo("1796152511296-1782e7ca3915", 400, 500, "Ripas verticais de madeira com frestas por onde passa a luz do dia.", "Alef Morais"),
      photo("1796152511419-41b6ec1e893e", 400, 500, "Detalhe da parede de pedra assentada em fiadas horizontais.", "Alef Morais"),
      photo("1796152511373-22850e6ac3a1", 400, 500, "Brises verticais escuros alternados com pedra clara, sobre o gramado.", "Alef Morais"),
    ],
    seoDescription:
      "Casa de dois pavimentos no Ribeirão da Ilha, Florianópolis, com base de pedra e brise de madeira. Projeto de arquitetura e interiores do Atelier Marés.",
  },
  {
    slug: "casa-campeche",
    title: "Casa Campeche",
    category: "residencial",
    place: "Campeche",
    city: "Florianópolis",
    year: "2023",
    area: "360 m²",
    scope: "Arquitetura e interiores",
    status: "Concluído",
    summary: "Uma casa de dois pavimentos entre palmeiras, com a piscina no meio do jardim.",
    text: [
      "A casa ocupa o fundo do lote e deixa a frente para o jardim. Na fachada, painéis de madeira escura alternam com grandes panos de vidro, protegidos por dentro com cortinas de linho.",
      "O caminho de entrada passa por uma parede de pedra e um portão de ripas de madeira. Nos fundos, o deck de madeira envolve a piscina, com um canteiro de palmeiras no meio da água.",
      "Na sala de pé-direito duplo, sofá curvo, mesas baixas de madeira e uma parede de pedra clara atrás da televisão.",
    ],
    cover: photo(
      "1796152481054-268a62811dfd",
      400,
      500,
      "Fachada de casa de dois pavimentos com painel de madeira escura, grandes janelas e palmeiras no jardim da frente.",
      "Alef Morais",
    ),
    gallery: [
      photo(
        "1796152511437-0c12d00b90c3",
        400,
        500,
        "Lateral da casa com parede de pedra, portão de ripas de madeira e caminho de placas de concreto no gramado.",
        "Alef Morais",
      ),
      photo(
        "1796152511535-0507fdbc0ba7",
        400,
        500,
        "Piscina de azulejos verde-água com canteiro de palmeiras no centro, cercada por deck de madeira.",
        "Alef Morais",
      ),
      photo(
        "1796152511460-f56026e0c463",
        400,
        500,
        "Sala vista do alto, com sofá curvo claro, mesas de centro de madeira e parede de pedra clara atrás da televisão.",
        "Alef Morais",
      ),
      photo(
        "1796152511365-a18009c7e02f",
        400,
        500,
        "Entrada da casa com porta de madeira escura, plantas de folhas vermelhas e degraus de concreto sobre o gramado.",
        "Alef Morais",
      ),
      photo(
        "1796152511508-bdfc6d77e6d9",
        400,
        500,
        "Poltrona de madeira com assento de linho ao lado de uma mesa redonda de madeira, sob um quadro colorido.",
        "Alef Morais",
      ),
    ],
    seoDescription:
      "Casa de dois pavimentos no Campeche, Florianópolis, com fachada de madeira, jardim de palmeiras e piscina. Projeto do Atelier Marés.",
  },
  {
    slug: "casa-sambaqui",
    title: "Casa Sambaqui",
    category: "interiores",
    place: "Sambaqui",
    city: "Florianópolis",
    year: "2024",
    area: "240 m²",
    scope: "Interiores e marcenaria",
    status: "Concluído",
    summary: "Interiores de uma casa de concreto na encosta, com a sala aberta para o morro.",
    text: [
      "A casa já tinha a estrutura de concreto aparente e as paredes de vidro voltadas para o morro. Fizemos os interiores sem esconder isso: piso claro contínuo, marcenaria baixa e nenhum forro sobre o concreto.",
      "A cozinha é uma bancada única de pedra clara, com armários cinza de piso a teto, e se abre para a varanda quando o caixilho de correr some na parede. No banho, pedra clara e gabinete de madeira repetem a paleta.",
    ],
    cover: photo(
      "1758565811178-6341e9999f48",
      400,
      569,
      "Sala com teto de concreto aparente, sofá claro e parede inteira de vidro aberta para o morro verde.",
      "Caroline Badran",
    ),
    gallery: [
      photo(
        "1758565811522-86b7ba4d5300",
        400,
        248,
        "Cozinha integrada à varanda pelo caixilho de vidro aberto, com bancada clara e mesa de jantar ao fundo.",
        "Caroline Badran",
      ),
      photo(
        "1758565811352-a439bd6f956e",
        400,
        600,
        "Cozinha com bancada de pedra clara, armários cinza de piso a teto e mesa de jantar de madeira ao fundo.",
        "Caroline Badran",
      ),
      photo(
        "1763485956292-7b9bed7b3c10",
        400,
        600,
        "Banheiro com bancada de pedra clara, gabinete de madeira, espelho arredondado e pendente preto.",
        "Peter Muniz",
      ),
    ],
    seoDescription:
      "Interiores de uma casa de concreto aparente no Sambaqui, Florianópolis, com sala de vidro voltada para o morro. Projeto do Atelier Marés.",
  },
  {
    slug: "casa-lagoa",
    title: "Casa Lagoa",
    category: "residencial",
    place: "Lagoa da Conceição",
    city: "Florianópolis",
    year: "2022",
    area: "380 m²",
    scope: "Arquitetura e interiores",
    status: "Concluído",
    summary: "Uma casa de madeira e pedra que se abre inteira para o deck da piscina.",
    text: [
      "A casa tem dois pavimentos sob um telhado de madeira de beirais largos, que sombreiam os panos de vidro da sala e dos quartos. A base de pedra fecha o lado do vento sul.",
      "Nos fundos, a sala se abre inteira para o deck e a piscina. Por dentro, painéis de madeira, pé-direito alto e luz do dia entrando pelas janelas de cima.",
    ],
    cover: photo(
      "1760067537265-dc9f11824eda",
      400,
      171,
      "Casa de dois pavimentos com fachada de madeira e pedra, palmeiras e gramado na frente, sob céu com nuvens.",
      "Alef Morais",
    ),
    gallery: [
      photo(
        "1760067537640-6ffab10b27d2",
        400,
        225,
        "Piscina com espreguiçadeiras de madeira e guarda-sol diante da casa de madeira e vidro.",
        "Alef Morais",
      ),
      photo(
        "1760067537639-0fb475c87657",
        400,
        225,
        "Sala de pé-direito alto com painéis de madeira, sofá branco e mesa de jantar ao fundo.",
        "Alef Morais",
      ),
      photo(
        "1760067537524-a0c0703d9721",
        400,
        225,
        "Sala com parede de painéis de madeira e luz natural entrando pelas janelas altas.",
        "Alef Morais",
      ),
      photo(
        "1760067537275-29871b27a653",
        400,
        225,
        "Fachada da casa com volume de madeira, base de pedra e palmeiras junto à entrada.",
        "Alef Morais",
      ),
    ],
    seoDescription:
      "Casa de madeira e pedra na Lagoa da Conceição, Florianópolis, aberta para o deck da piscina. Projeto do Atelier Marés.",
  },
  {
    slug: "apartamento-jurere",
    title: "Apartamento Jurerê",
    category: "interiores",
    place: "Jurerê Internacional",
    city: "Florianópolis",
    year: "2023",
    area: "220 m²",
    scope: "Interiores e marcenaria",
    status: "Concluído",
    summary: "Paredes curvas de ripas de madeira conduzem da entrada até a sala.",
    text: [
      "A entrada era um corredor estreito. Revestimos as paredes com ripas de madeira em curva, que guiam o caminho até a sala e escondem as portas dos armários e do lavabo.",
      "Na cozinha, marcenaria clara de piso a teto e um único volume em vinho. Nos banheiros, a mesma pedra clara reveste piso, paredes e bancada.",
    ],
    cover: photo(
      "1762815990312-5d77b1e907f5",
      400,
      533,
      "Parede curva revestida de ripas verticais de madeira clara sobre piso de madeira.",
      "Daniela Almeida",
    ),
    gallery: [
      photo(
        "1729837149090-764b4272c2d7",
        400,
        600,
        "Cozinha com marcenaria clara de piso a teto e um volume de armários em vinho.",
        "Steffen Lemmerzahl",
      ),
      photo("1763485956292-6fb531f01b0c", 400, 267, "Banheiro revestido de pedra travertina, com chuveiro embutido e luz no rodapé.", "Peter Muniz"),
      photo(
        "1763485956243-50068d04a1ad",
        400,
        267,
        "Banheiro em tons de pedra com bancada larga, espelho arredondado e box de vidro.",
        "Peter Muniz",
      ),
    ],
    seoDescription:
      "Interiores de um apartamento em Jurerê Internacional, Florianópolis, com paredes curvas de ripas de madeira. Projeto do Atelier Marés.",
  },
  {
    slug: "casa-cacupe",
    title: "Casa Cacupé",
    category: "interiores",
    place: "Cacupé",
    city: "Florianópolis",
    year: "2025",
    area: "210 m²",
    scope: "Interiores",
    status: "Concluído",
    summary: "Uma cozinha linear de madeira que leva a luz do jardim até o centro da casa.",
    text: [
      "A cozinha ocupa toda a extensão da casa, da porta do jardim até a sala. Bancada clara, armários de madeira sem puxadores e piso de placas grandes ajudam a luz a correr pelo ambiente.",
      "Na sala, sofá baixo e mesa de centro de madeira maciça; no canto de leitura, piso de madeira em espinha de peixe. No banho da suíte, a banheira escura contrasta com a parede de pedra.",
    ],
    cover: photo(
      "1502005097973-6a7082348e28",
      400,
      600,
      "Cozinha linear com armários de madeira, bancada clara e portas abertas para o jardim ao fundo.",
      "Jason Briscoe",
    ),
    gallery: [
      photo("1605774337664-7a846e9cdf17", 400, 300, "Sala com sofá verde-acinzentado, mesa de centro de madeira e tapete claro.", "Katja Rooke"),
      photo(
        "1585128792020-803d29415281",
        400,
        600,
        "Canto de leitura com poltrona, aparador de madeira e piso em espinha de peixe sob a luz da janela.",
        "Julia",
      ),
      photo(
        "1779364867798-386fb7213a2c",
        400,
        600,
        "Cama de lençóis brancos iluminada pelo sol da manhã, com luminária de chão ao lado.",
        "Ксения Лапшина",
      ),
      photo(
        "1642755622569-69a0a6f180a6",
        400,
        500,
        "Banheira preta ao lado de parede de pedra escura, com piso e paredes de madeira.",
        "Bilal Mansuri",
      ),
    ],
    seoDescription:
      "Interiores de uma casa no Cacupé, Florianópolis, com cozinha linear de madeira aberta para o jardim. Projeto do Atelier Marés.",
  },
];

/* ───────────── Princípios (abordagem) ───────────── */

export const principles = [
  {
    title: "Luz filtrada",
    text: "No litoral o sol é forte e o vento sul é frio. Orientamos a casa, os beirais e as venezianas antes de escolher qualquer acabamento. Na Casa do Ribeirão, o brise de madeira dos quartos segura o sol da tarde.",
  },
  {
    title: "Casa e interior juntos",
    text: "Marcenaria, iluminação e materiais nascem com a planta. Nada fica para ser resolvido depois, na obra. Na Casa Sambaqui, a marcenaria baixa foi desenhada para não cobrir a vista do morro.",
  },
  {
    title: "Obra acompanhada",
    text: "Visitamos a obra durante a execução e respondemos às dúvidas do construtor, para que o desenho chegue inteiro ao fim.",
  },
];

/* ───────────── Equipe (EXEMPLO FICTÍCIO) ───────────── */

export const team: TeamMember[] = [
  {
    name: "Helena Marques",
    role: "Arquiteta, sócia",
    bio: "Coordena os projetos de arquitetura e cuida da primeira conversa com cada cliente.",
  },
  {
    name: "Rafael Antunes",
    role: "Arquiteto, sócio",
    bio: "Responsável pela implantação, pelo estudo de sol e vento e pela compatibilização com a estrutura.",
  },
  {
    name: "Luísa Kretzer",
    role: "Arquiteta de interiores",
    bio: "Desenha a marcenaria, a iluminação e escolhe os materiais junto com o cliente.",
  },
  {
    name: "Tomás Vieira",
    role: "Arquiteto, acompanhamento de obra",
    bio: "Faz as visitas de obra e é o contato do construtor durante a execução.",
  },
];

/* ───────────── Etapas do processo ───────────── */

export const steps: Step[] = [
  {
    title: "Conversa inicial",
    happens: "Conversamos sobre a família, a rotina, o terreno ou o imóvel e o investimento previsto para a obra.",
    receives: "Uma proposta com o escopo, as etapas e os honorários.",
  },
  {
    title: "Visita ao terreno",
    happens: "Vamos até o lugar para ver a topografia, a vista, o caminho do sol e do vento, e conferimos a legislação do município.",
    receives: "Um levantamento com tudo o que o terreno pede e permite.",
  },
  {
    title: "Estudo preliminar",
    happens: "Desenhamos a primeira ideia da casa: implantação, volumes e a relação de cada ambiente com a paisagem.",
    receives: "Plantas, cortes e imagens para aprovar o caminho antes de detalhar.",
  },
  {
    title: "Anteprojeto",
    happens: "Ajustamos o estudo com você e definimos materiais, aberturas e estrutura junto com os engenheiros.",
    receives: "O projeto para aprovação na prefeitura e a base para o construtor estimar o custo da obra.",
  },
  {
    title: "Projeto executivo e de interiores",
    happens: "Detalhamos tudo o que a obra precisa: esquadrias, marcenaria, iluminação, revestimentos e louças.",
    receives: "O conjunto completo de desenhos e especificações para orçar e construir.",
  },
  {
    title: "Acompanhamento de obra",
    happens: "Visitamos a obra em momentos combinados, respondemos ao construtor e conferimos o que foi executado.",
    receives: "Relatórios de visita e a casa entregue como foi desenhada.",
  },
];

/* ───────────── Formulário de contato ───────────── */

export const contactForm = {
  fields: {
    name: { label: "Nome", placeholder: "Seu nome", error: "Escreva seu nome." },
    type: { label: "Tipo de projeto", placeholder: "Escolha uma opção", error: "Escolha o tipo de projeto." },
    city: { label: "Cidade do projeto", placeholder: "Ex.: Florianópolis", error: "Escreva a cidade do projeto." },
    message: {
      label: "Mensagem",
      placeholder: "Conte um pouco sobre o terreno ou o imóvel e o que você imagina",
      hint: "Opcional",
    },
  },
  projectTypes: ["Casa", "Casa de praia", "Apartamento", "Interiores", "Reforma", "Outro"],
  submit: "Abrir no WhatsApp",
  /** Ao enviar, o WhatsApp abre com este texto. {nome}, {tipo}, {cidade} e {mensagem} são trocados pelo que foi preenchido. */
  template: "Olá, Atelier Marés. Meu nome é {nome} e quero conversar sobre um projeto.\n\nTipo: {tipo}\nCidade: {cidade}{mensagem}",
  messagePrefix: "\n\n",
  sent: "O WhatsApp abriu em outra aba com a mensagem pronta. Se não abriu, use o link abaixo.",
  sentLink: "Abrir o WhatsApp de novo",
  errorSummary: "Faltam alguns campos. Confira as mensagens abaixo de cada um.",
};

/* ───────────── Páginas ───────────── */

const firstProject = projects[0];

export const pages = {
  home: {
    seo: {
      title: "Atelier Marés Arquitetura | Casas e interiores em Florianópolis",
      description:
        "Escritório de arquitetura e interiores em Florianópolis. Projetamos casas, casas de praia e apartamentos no litoral de Santa Catarina.",
      ogImage: firstProject.cover,
    } satisfies PageSeo,
    title: "Casas e interiores no litoral de Santa Catarina.",
    lead: "Projetamos a casa e o que vai dentro dela na mesma prancheta.",
    cta: "Ver projetos",
    /** Projeto da foto de abertura */
    heroProject: "casa-do-ribeirao",
    featuredTitle: "Projetos",
    featuredLink: "Todos os projetos",
    /** Projetos em destaque, abaixo da abertura */
    featured: ["casa-campeche", "casa-sambaqui", "casa-lagoa"],
    approachTitle: "Começamos pelo terreno, pela luz e pelo vento.",
    approachText:
      "Antes de desenhar a casa, olhamos o lugar: de onde vem o vento sul, onde bate o sol da tarde, o que a vista pede para enquadrar. Isso define a orientação, os beirais e as venezianas. Só depois vêm os acabamentos.",
    approachLink: "Conheça o escritório",
    processTitle: "Como trabalhamos",
    processText: "Seis etapas, da conversa inicial ao acompanhamento de obra. Em cada uma, você sabe o que acontece e o que recebe.",
    processLink: "Ver o processo",
  },
  projects: {
    seo: {
      title: "Projetos | Atelier Marés Arquitetura",
      description:
        "Casas, casas de praia e interiores de apartamentos projetados pelo Atelier Marés em Florianópolis e no litoral de Santa Catarina.",
      ogImage: projects[1].cover,
    } satisfies PageSeo,
    title: "Projetos",
    lead: "Casas, casas de praia e interiores em Florianópolis e no litoral catarinense.",
    filterLabel: "Filtrar projetos por tipo",
    filterAll: "Todos",
    count: { one: "{n} projeto", other: "{n} projetos" },
  },
  project: {
    backLink: "Todos os projetos",
    factsTitle: "Ficha técnica",
    facts: {
      place: "Local",
      year: "Ano",
      area: "Área",
      category: "Categoria",
      scope: "Escopo",
      status: "Situação",
      credits: "Fotos",
    },
    galleryTitle: "Fotos do projeto",
    nextLabel: "Próximo projeto",
  },
  studio: {
    seo: {
      title: "Escritório | Atelier Marés Arquitetura",
      description:
        "O Atelier Marés é um escritório de arquitetura e interiores em Florianópolis. Conheça a abordagem e a equipe.",
      ogImage: photos.studioLight,
    } satisfies PageSeo,
    title: "Um ateliê pequeno em Florianópolis.",
    about: [
      "O Atelier Marés projeta casas, casas de praia e interiores no litoral de Santa Catarina. Trabalhamos com poucos projetos por vez, para que cada um tenha a atenção de quem o desenhou do primeiro traço até a entrega.",
      "Partimos sempre do lugar: a inclinação do terreno, a direção do vento, onde nasce e onde se põe o sol, a vista que vale a pena enquadrar. Daí desenhamos a casa e, junto com ela, a marcenaria, a iluminação e os materiais.",
    ],
    approachTitle: "Abordagem",
    teamTitle: "Equipe",
  },
  process: {
    seo: {
      title: "Processo | Atelier Marés Arquitetura",
      description:
        "As etapas de um projeto com o Atelier Marés, da primeira conversa ao acompanhamento de obra, e o que você recebe em cada uma.",
      ogImage: projects[3].cover,
    } satisfies PageSeo,
    title: "Como trabalhamos",
    lead: "Seis etapas, da primeira conversa à casa pronta. O tempo de cada uma depende do tamanho do projeto e combinamos isso na proposta.",
    happensLabel: "O que acontece",
    receivesLabel: "O que você recebe",
  },
  contact: {
    seo: {
      title: "Contato | Atelier Marés Arquitetura",
      description:
        "Conte sobre o seu projeto de casa ou interiores. O formulário abre o WhatsApp do Atelier Marés com a mensagem pronta.",
      ogImage: projects[2].cover,
    } satisfies PageSeo,
    title: "Conte sobre o seu projeto.",
    lead: "Preencha os campos e o WhatsApp abre com a mensagem pronta. Você revisa e envia.",
    asideTitle: "Onde atendemos",
    nextTitle: "Depois da mensagem",
    nextText: "Respondemos pelo WhatsApp e marcamos a conversa inicial. Dela sai uma proposta com o escopo, as etapas e os honorários.",
    directTitle: "Prefere escrever direto?",
    directLink: "Abrir conversa no WhatsApp",
  },
  notFound: {
    seo: {
      title: "Página não encontrada | Atelier Marés Arquitetura",
      description: "Esta página não existe. Veja os projetos do Atelier Marés.",
      ogImage: firstProject.cover,
    } satisfies PageSeo,
    title: "Esta página não existe.",
    lead: "O endereço pode ter mudado. Os projetos continuam aqui.",
    link: "Ver projetos",
  },
};

/** Bloco verde de contato, no fim da página inicial e das páginas internas */
export const contactBlock = {
  title: "Conte sobre o seu projeto.",
  text: "Diga onde fica o terreno ou o apartamento e o que você imagina. Respondemos pelo WhatsApp.",
  primary: "Falar pelo WhatsApp",
  secondary: "Preencher o formulário",
};
