/* =========================================================================
   data.js: todo o conteúdo do site vive aqui.
   Para editar textos ou números, mexe só neste ficheiro.
   ========================================================================= */

const PROFILE = {
  nome: "Gonçalo Ribeiro",
  idade: 26,
  cidade: "Porto, Portugal",
  email: "goncaloribeiro99@gmail.com",
  telefone: "+351 925 710 394",
  telefoneRaw: "351925710394",
  linkedin: "https://www.linkedin.com/in/goncalonunesribeiro/",
  instagramAcademia: "https://www.instagram.com/padelhomept/",

  foto: "assets/img/perfil.jpg",
  fotoPadel: "assets/img/padel.jpg",
  fotoCursor: "assets/img/cursor.jpg",
  // Stand da Fibrion no congresso da OMD. Larga os ficheiros com estes nomes.
  fotoStand: "assets/img/fibrion-stand.jpg",
  fotoStand2: "assets/img/fibrion-stand-2.jpg",
  fotoStand3: "assets/img/fibrion-logo.jpg",

  teseTitulo: "Análise dos Motivos de Prática Desportiva e do Nível de Satisfação Intrínseca do Consumidor de Padel Português",
  teseInstituicao: "IPAM, Instituto Português de Administração de Marketing, Porto",
  teseUrl: "https://comum.rcaap.pt/entities/publication/fba10b16-0315-412e-97c7-863eba6212d1",
  tesePdf: "assets/docs/tese.pdf",

  // Currículo em PDF. No build de ficheiro único viaja embebido.
  cvPdf: "assets/docs/cv-goncalo-ribeiro-en.pdf",
  cvNome: "Goncalo-Ribeiro-CV.pdf",
  repo: "https://github.com/goncaloribeiro99-svg/claude"
};

/* ---------- Galeria "Fora do campo": Rockin'1000, Estádio de Leiria ---------- */
const GALERIA = [
  { src: "assets/img/padel.jpg",          classe: "g-tall2", chave: "gal_padel" },
  { src: "assets/img/rockin-estadio.jpg", classe: "",        chave: "gal_estadio" },
  { src: "assets/img/rockin-noite.jpg",   classe: "",        chave: "gal_noite"   }
  // rockin-palco.jpg está fora: é uma captura de ecrã, tem as riscas e as
  // setas do visualizador por cima. Se arranjares o original limpo, mete-o
  // com o mesmo nome e acrescenta aqui:
  // ,{ src: "assets/img/rockin-palco.jpg", classe: "", chave: "gal_palco" }
];

/* ---------- Números da capa (contadores animados) ---------- */
const STATS = [
  { valor: 3,     sufixo: "+", chave: "stat_anos" },
  { valor: 1,     sufixo: "",  chave: "stat_operacao" },
  { valor: 25000, sufixo: "+", chave: "stat_views" },
  { valor: 3,     sufixo: "",  chave: "stat_idiomas" },
  { valor: 2023,  sufixo: "",  chave: "stat_fibrion", raw: true }
];

/* ---------- Percurso profissional ----------
   periodo, local e cargo são objetos por idioma: as abreviaturas dos meses
   e os nomes das cidades mudam de língua. ------------------------------- */
const PERCURSO = [
  {
    empresa: "Fibrion Health Solutions",
    periodo: { pt: "jun 2023 a ", en: "Jun 2023 to ", es: "jun 2023 a " },
    periodoFim: { pt: "presente", en: "present", es: "presente" },
    local: { pt: "Porto e Gondomar", en: "Porto and Gondomar", es: "Oporto y Gondomar" },
    destaque: true,
    cargo: { pt: "Marketing Manager", en: "Marketing Manager", es: "Marketing Manager" },
    desc: {
      pt: "Estruturei a operação de marketing de raiz, numa empresa que começou do zero. Responsável por Marketing, Recursos Humanos e Eventos: publicidade online, planeamento, produção de feiras e supervisão de stands.",
      en: "I built the marketing operation from the ground up at a company starting from zero. Responsible for Marketing, HR and Events: online advertising, planning, trade show production and booth supervision.",
      es: "Estructuré la operación de marketing desde cero, en una empresa que empezaba de cero. Responsable de Marketing, Recursos Humanos y Eventos: publicidad online, planificación, producción de ferias y supervisión de stands."
    }
  },
  {
    empresa: "Padel Home",
    periodo: { pt: "2026 a ", en: "2026 to ", es: "2026 a " },
    periodoFim: { pt: "presente", en: "present", es: "presente" },
    local: { pt: "Porto", en: "Porto", es: "Oporto" },
    destaque: true,
    cargo: { pt: "Marketing em regime freelance, academia de padel", en: "Freelance marketing, padel academy", es: "Marketing freelance, academia de pádel" },
    desc: {
      pt: "Academia de padel nova. Construí a presença digital do zero: posicionamento, linha editorial e produção de vídeo. Um vídeo alcançou 13 mil visualizações com a conta a ter apenas um mês.",
      en: "A brand new padel academy. I built the digital presence from zero: positioning, editorial line and video production. One video reached 13 thousand views with the account only a month old.",
      es: "Academia de pádel nueva. Construí la presencia digital desde cero: posicionamiento, línea editorial y producción de vídeo. Un vídeo alcanzó 13 mil visualizaciones con la cuenta con solo un mes."
    }
  },
  {
    empresa: "Padel Nuestro Portugal",
    periodo: { pt: "fev 2025 a abr 2026", en: "Feb 2025 to Apr 2026", es: "feb 2025 a abr 2026" },
    local: { pt: "Porto", en: "Porto", es: "Oporto" },
    destaque: true,
    cargo: { pt: "Content Manager", en: "Content Manager", es: "Content Manager" },
    desc: {
      pt: "Responsável pela criação de conteúdo nas redes sociais do maior retalhista especializado em padel. Conteúdo de loja, de produto e de comunidade. O que funciona, funciona porque é sobre o jogo e não sobre o catálogo.",
      en: "Responsible for social media content for the largest padel specialist retailer. Store, product and community content. What works, works because it is about the game and not about the catalogue.",
      es: "Responsable de la creación de contenido en las redes sociales del mayor retailer especializado en pádel. Contenido de tienda, de producto y de comunidad. Lo que funciona, funciona porque va del juego y no del catálogo."
    }
  },
  {
    empresa: "MSO Medical Solutions",
    periodo: { pt: "fev 2023 a jun 2023", en: "Feb 2023 to Jun 2023", es: "feb 2023 a jun 2023" },
    local: { pt: "Aveiro", en: "Aveiro", es: "Aveiro" },
    cargo: { pt: "Product Marketer, estágio", en: "Product Marketer, internship", es: "Product Marketer, prácticas" },
    desc: {
      pt: "Marketing de produto num ambiente técnico e regulado: posicionamento, materiais de apoio à venda e estratégia de produto.",
      en: "Product marketing in a technical, regulated environment: positioning, sales support materials and product strategy.",
      es: "Marketing de producto en un entorno técnico y regulado: posicionamiento, materiales de apoyo a la venta y estrategia de producto."
    }
  },
  {
    empresa: "CPMPharma",
    periodo: { pt: "abr 2020 a set 2020", en: "Apr 2020 to Sep 2020", es: "abr 2020 a sep 2020" },
    local: { pt: "Porto", en: "Porto", es: "Oporto" },
    cargo: { pt: "Marketing, aprendiz", en: "Marketing, apprentice", es: "Marketing, aprendiz" },
    desc: {
      pt: "Primeira passagem por marketing: estratégia de produto e apoio à operação comercial.",
      en: "First step into marketing: product strategy and commercial support.",
      es: "Primer paso en marketing: estrategia de producto y apoyo a la operación comercial."
    }
  }
];

/* ---------- Portefólio de projetos ---------- */
const PROVA = [
  { kpi: { pt: "Do zero",  en: "From zero", es: "Desde cero" }, chave: "prova_1", link: null },
  { kpi: { pt: "25 000+",  en: "25,000+",   es: "25.000+"   }, chave: "prova_2", link: "https://www.instagram.com/reel/DVZVAviDmRg/" },
  { kpi: { pt: "13 000",   en: "13,000",    es: "13.000"    }, chave: "prova_3", link: "https://www.instagram.com/padelhomept/" },
  { kpi: { pt: "Este site", en: "This site", es: "Esta web" }, chave: "prova_4", link: "https://github.com/goncaloribeiro99-svg/claude" }
];

/* ---------- Ferramentas, agrupadas como a função as pede ---------- */
const FERRAMENTAS = {
  pt: [
    { g: "Conteúdo e design", i: ["Canva", "Adobe Photoshop", "Adobe Illustrator", "Produção e edição de vídeo", "Copywriting"] },
    { g: "Canais e campanhas", i: ["Meta Business Suite", "Meta Ads", "Mailchimp", "Gestão de redes sociais", "SEO"] },
    { g: "Dados e planeamento", i: ["Google Analytics", "Microsoft Excel", "Microsoft 365", "Plano anual de marketing", "Relatórios de campanha"] },
    { g: "Operação", i: ["Eventos corporativos e feiras", "Employer branding", "Recrutamento", "Agentes de IA (Claude)", "HTML, CSS e JavaScript"] }
  ],
  en: [
    { g: "Content and design", i: ["Canva", "Adobe Photoshop", "Adobe Illustrator", "Video production and editing", "Copywriting"] },
    { g: "Channels and campaigns", i: ["Meta Business Suite", "Meta Ads", "Mailchimp", "Social media management", "SEO"] },
    { g: "Data and planning", i: ["Google Analytics", "Microsoft Excel", "Microsoft 365", "Annual marketing plan", "Campaign reporting"] },
    { g: "Operations", i: ["Corporate events and trade shows", "Employer branding", "Recruitment", "AI agents (Claude)", "HTML, CSS and JavaScript"] }
  ],
  es: [
    { g: "Contenido y diseño", i: ["Canva", "Adobe Photoshop", "Adobe Illustrator", "Producción y edición de vídeo", "Copywriting"] },
    { g: "Canales y campañas", i: ["Meta Business Suite", "Meta Ads", "Mailchimp", "Gestión de redes sociales", "SEO"] },
    { g: "Datos y planificación", i: ["Google Analytics", "Microsoft Excel", "Microsoft 365", "Plan anual de marketing", "Informes de campaña"] },
    { g: "Operación", i: ["Eventos corporativos y ferias", "Employer branding", "Reclutamiento", "Agentes de IA (Claude)", "HTML, CSS y JavaScript"] }
  ]
};

/* ---------- Parte 04: a Fibrion em destaque ---------- */
const FIBRION = {
  pt: {
    titulo: "Marketing construído de raiz, numa empresa que começou do zero",
    paras: [
      "Entrei na Fibrion Health Solutions quando não existia função de marketing. Não havia plano, nem linha de comunicação, nem presença digital. Havia um produto e um mercado para abrir.",
      "Construí o plano anual e passei a executá-lo: identidade de comunicação, conteúdo para públicos diferentes, publicidade online, gestão dos canais e leitura dos resultados para corrigir o que não estava a funcionar.",
      "A responsabilidade foi além do marketing. Acumulei Recursos Humanos e Eventos, o que significou recrutar, planear e produzir a presença da empresa em feiras do setor, e supervisionar os stands no local."
    ],
    marcos: [
      { t: "Plano anual", d: "Definido, executado e revisto com base em resultados" },
      { t: "Feiras do setor", d: "Produção do stand e supervisão no local, com marcas parceiras internacionais" },
      { t: "Canais digitais", d: "Criados de raiz e mantidos com consistência visual e editorial" },
      { t: "Recursos Humanos", d: "Recrutamento e iniciativas de envolvimento da equipa" }
    ]
  },
  en: {
    titulo: "Marketing built from the ground up, at a company starting from zero",
    paras: [
      "I joined Fibrion Health Solutions when there was no marketing function. No plan, no communication line, no digital presence. There was a product and a market to open.",
      "I built the annual plan and then ran it: communication identity, content for different audiences, online advertising, channel management, and reading the results to correct what was not working.",
      "The responsibility went beyond marketing. I also took on HR and Events, which meant recruiting, planning and producing the company's presence at industry trade shows, and supervising the stands on site."
    ],
    marcos: [
      { t: "Annual plan", d: "Defined, executed and revised against results" },
      { t: "Industry trade shows", d: "Stand production and on-site supervision, alongside international partner brands" },
      { t: "Digital channels", d: "Built from zero and kept visually and editorially consistent" },
      { t: "Human Resources", d: "Recruitment and team engagement initiatives" }
    ]
  },
  es: {
    titulo: "Marketing construido desde la raíz, en una empresa que empezaba de cero",
    paras: [
      "Entré en Fibrion Health Solutions cuando no existía función de marketing. No había plan, ni línea de comunicación, ni presencia digital. Había un producto y un mercado por abrir.",
      "Construí el plan anual y pasé a ejecutarlo: identidad de comunicación, contenido para públicos distintos, publicidad online, gestión de los canales y lectura de resultados para corregir lo que no funcionaba.",
      "La responsabilidad fue más allá del marketing. Asumí también Recursos Humanos y Eventos, lo que supuso reclutar, planificar y producir la presencia de la empresa en ferias del sector, y supervisar los stands in situ."
    ],
    marcos: [
      { t: "Plan anual", d: "Definido, ejecutado y revisado según resultados" },
      { t: "Ferias del sector", d: "Producción del stand y supervisión in situ, junto a marcas socias internacionales" },
      { t: "Canales digitales", d: "Creados desde cero y mantenidos con consistencia visual y editorial" },
      { t: "Recursos Humanos", d: "Reclutamiento e iniciativas de implicación del equipo" }
    ]
  }
};

/* ---------- Parte 08: como este site foi feito ---------- */
const CODIGO = {
  pt: [
    { t: "Dirigido por mim", d: "Construído com o Claude, decisão a decisão: estrutura, conteúdo, identidade e cada correção." },
    { t: "Sem framework", d: "HTML, CSS e JavaScript. Nenhuma dependência de runtime." },
    { t: "Fundo em WebGL", d: "Um fragment shader traça a geometria do logótipo por raio, com iluminação e movimento ligados ao scroll." },
    { t: "Três idiomas", d: "Troca sem recarregar, com todas as chaves verificadas nas três línguas." },
    { t: "Dois temas", d: "Claro e escuro em tokens, a seguir a preferência do sistema, com contraste verificado." },
    { t: "Acessibilidade", d: "Respeita prefers-reduced-motion, com foco visível e aria-labels traduzidas." },
    { t: "Publicação contínua", d: "GitHub Actions publica a cada push. Sem passos manuais." }
  ],
  en: [
    { t: "Directed by me", d: "Built with Claude, decision by decision: structure, content, identity and every fix." },
    { t: "No framework", d: "HTML, CSS and JavaScript. No runtime dependencies." },
    { t: "WebGL background", d: "A fragment shader ray-traces the logo geometry, with lighting and motion driven by scroll." },
    { t: "Three languages", d: "Switches without a reload, with every key verified across all three." },
    { t: "Two themes", d: "Light and dark as tokens, following the system preference, contrast checked." },
    { t: "Accessibility", d: "Honours prefers-reduced-motion, with visible focus and translated aria-labels." },
    { t: "Continuous deployment", d: "GitHub Actions publishes on every push. No manual steps." }
  ],
  es: [
    { t: "Dirigido por mí", d: "Construida con Claude, decisión a decisión: estructura, contenido, identidad y cada corrección." },
    { t: "Sin framework", d: "HTML, CSS y JavaScript. Ninguna dependencia de runtime." },
    { t: "Fondo en WebGL", d: "Un fragment shader traza la geometría del logotipo por rayo, con iluminación y movimiento ligados al scroll." },
    { t: "Tres idiomas", d: "Cambia sin recargar, con todas las claves verificadas en los tres." },
    { t: "Dos temas", d: "Claro y oscuro en tokens, siguiendo la preferencia del sistema, con contraste verificado." },
    { t: "Accesibilidad", d: "Respeta prefers-reduced-motion, con foco visible y aria-labels traducidas." },
    { t: "Publicación continua", d: "GitHub Actions publica en cada push. Sin pasos manuales." }
  ]
};

/* ---------- Parte 02: o argumento ---------- */
const ARGUMENTO = {
  pt: {
    titulo: "Marketing B2B num setor técnico, construído a partir do zero",
    paras: [
      "Há três anos que lidero a função de marketing na Fibrion Health Solutions. Entrei quando ela não existia: construí o plano anual, a linha de comunicação, os canais digitais, as campanhas e a presença em feiras, e acumulei Recursos Humanos e Eventos.",
      "Saúde é um setor regulado, com um comprador exigente e um ciclo de decisão longo. Aprendi a explicar valor técnico a quem decide por critérios técnicos, que é a mesma exigência de quem comunica para banca, seguros, indústria ou telecomunicações.",
      "Sou do Porto e trabalho em português, inglês e espanhol. Leio e escrevo código o suficiente para falar com uma equipa de desenvolvimento sem intermediários, e este site é a prova: construí-o com o Claude, na identidade da Mozantech."
    ],
    bullets: [
      "Plano anual de marketing, da definição à execução e à leitura de resultados",
      "Conteúdo e campanhas para públicos técnicos, internos e externos",
      "Eventos corporativos e feiras, da produção à supervisão no local"
    ]
  },
  en: {
    titulo: "B2B marketing in a technical sector, built from the ground up",
    paras: [
      "For three years I have led the marketing function at Fibrion Health Solutions. I joined when it did not exist: I built the annual plan, the communication line, the digital channels, the campaigns and the trade show presence, and also took on HR and Events.",
      "Health is a regulated sector, with a demanding buyer and a long decision cycle. I learned to explain technical value to people who decide on technical grounds, which is the same demand faced by anyone communicating for banking, insurance, manufacturing or telecommunications.",
      "I am from Porto and I work in Portuguese, English and Spanish. I read and write enough code to talk to a development team without an interpreter, and this site is the proof: I built it with Claude, in Mozantech's identity."
    ],
    bullets: [
      "An annual marketing plan, from definition through execution to reading the results",
      "Content and campaigns for technical audiences, internal and external",
      "Corporate events and trade shows, from production to on-site supervision"
    ]
  },
  es: {
    titulo: "Marketing B2B en un sector técnico, construido desde cero",
    paras: [
      "Desde hace tres años lidero la función de marketing en Fibrion Health Solutions. Entré cuando no existía: construí el plan anual, la línea de comunicación, los canales digitales, las campañas y la presencia en ferias, y asumí además Recursos Humanos y Eventos.",
      "La salud es un sector regulado, con un comprador exigente y un ciclo de decisión largo. Aprendí a explicar valor técnico a quien decide por criterios técnicos, que es la misma exigencia de quien comunica para banca, seguros, industria o telecomunicaciones.",
      "Soy de Oporto y trabajo en portugués, inglés y español. Leo y escribo código suficiente para hablar con un equipo de desarrollo sin intermediarios, y esta web es la prueba: la construí con Claude, en la identidad de Mozantech."
    ],
    bullets: [
      "Plan anual de marketing, de la definición a la ejecución y a la lectura de resultados",
      "Contenido y campañas para públicos técnicos, internos y externos",
      "Eventos corporativos y ferias, de la producción a la supervisión in situ"
    ]
  }
};

/* ---------- Parte 05: competências (alimenta a secção fixada) ---------- */
const COMPETENCIAS = {
  pt: [
    { f: "Hard skills", t: "Competências técnicas", i: [
      "Estratégia e planeamento de marketing",
      "Campanhas pagas em Meta Ads, SEO e métricas",
      "Produção e edição de vídeo em Adobe",
      "Copywriting e definição de linha editorial"
    ] },
    { f: "Soft skills", t: "Competências transversais", i: [
      "Autonomia para montar uma operação do zero",
      "Comunicação com equipas, clientes e fornecedores",
      "Adaptação a contextos técnicos e regulados",
      "Organização de eventos, feiras e stands"
    ] },
    { f: "Formação e idiomas", t: "Base académica", i: [
      "Mestrado em Marketing pelo IPAM Porto",
      "Dissertação sobre o consumidor português de padel",
      "Português nativo, inglês fluente, espanhol funcional"
    ] }
  ],
  en: [
    { f: "Hard skills", t: "Technical skills", i: [
      "Marketing strategy and planning",
      "Paid campaigns on Meta Ads, SEO and metrics",
      "Video production and editing in Adobe",
      "Copywriting and editorial line definition"
    ] },
    { f: "Soft skills", t: "Transferable skills", i: [
      "Autonomy to build an operation from the ground up",
      "Communication with teams, clients and suppliers",
      "Adapting to technical and regulated contexts",
      "Organising events, trade shows and booths"
    ] },
    { f: "Education and languages", t: "Academic base", i: [
      "Master's in Marketing from IPAM Porto",
      "Dissertation on the Portuguese padel consumer",
      "Native Portuguese, fluent English, working Spanish"
    ] }
  ],
  es: [
    { f: "Hard skills", t: "Competencias técnicas", i: [
      "Estrategia y planificación de marketing",
      "Campañas de pago en Meta Ads, SEO y métricas",
      "Producción y edición de vídeo en Adobe",
      "Copywriting y definición de línea editorial"
    ] },
    { f: "Soft skills", t: "Competencias transversales", i: [
      "Autonomía para montar una operación desde cero",
      "Comunicación con equipos, clientes y proveedores",
      "Adaptación a contextos técnicos y regulados",
      "Organización de eventos, ferias y stands"
    ] },
    { f: "Formación e idiomas", t: "Base académica", i: [
      "Máster en Marketing por el IPAM Oporto",
      "Tesis sobre el consumidor portugués de pádel",
      "Portugués nativo, inglés fluido, español funcional"
    ] }
  ]
};
