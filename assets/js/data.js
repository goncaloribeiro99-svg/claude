/* =========================================================================
   data.js: todo o conteúdo do site vive aqui.
   Para editar textos ou números, mexe só neste ficheiro.
   ========================================================================= */

const PROFILE = {
  nome: "Gonçalo Ribeiro",
  nascimento: "1999-11-13",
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
  { valor: 2023,  sufixo: "",  chave: "stat_fibrion", raw: true },
  { valor: 2013,  sufixo: "",  chave: "stat_omd", raw: true }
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
    empresa: "Congresso da OMD",
    periodo: { pt: "2013 a ", en: "2013 to ", es: "2013 a " },
    periodoFim: { pt: "presente", en: "present", es: "presente" },
    local: { pt: "Portugal", en: "Portugal", es: "Portugal" },
    destaque: true,
    cargo: { pt: "Stands de grande dimensão, operação e design",
             en: "Large-scale stands, operations and design",
             es: "Stands de gran formato, operación y diseño" },
    desc: {
      pt: "Trabalho em stands de grande dimensão no congresso da OMD desde 2013. Desde 2023 apoio também a operação e o design das empresas expositoras, dos materiais visuais à logística no local.",
      en: "I have worked on large-scale stands at the OMD congress since 2013. Since 2023 I have also supported the operations and design of the exhibiting companies, from visual materials to on-site logistics.",
      es: "Trabajo en stands de gran formato en el congreso de la OMD desde 2013. Desde 2023 apoyo también la operación y el diseño de las empresas expositoras, de los materiales visuales a la logística in situ."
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
    { g: "Conteúdo e design", i: ["Canva", "Adobe Premiere Pro", "Adobe Photoshop", "Adobe Illustrator", "Copywriting"] },
    { g: "Canais e campanhas", i: ["Meta Business Suite", "Meta Ads", "Mailchimp", "Shopify", "Gestão de redes sociais", "SEO"] },
    { g: "Dados e planeamento", i: ["Google Analytics", "Microsoft Excel", "Microsoft 365", "Plano anual de marketing", "Relatórios de campanha"] },
    { g: "Operação", i: ["Eventos corporativos e feiras", "Employer branding", "Recrutamento", "Agentes de IA (Claude)", "HTML, CSS e JavaScript"] }
  ],
  en: [
    { g: "Content and design", i: ["Canva", "Adobe Premiere Pro", "Adobe Photoshop", "Adobe Illustrator", "Copywriting"] },
    { g: "Channels and campaigns", i: ["Meta Business Suite", "Meta Ads", "Mailchimp", "Shopify", "Social media management", "SEO"] },
    { g: "Data and planning", i: ["Google Analytics", "Microsoft Excel", "Microsoft 365", "Annual marketing plan", "Campaign reporting"] },
    { g: "Operations", i: ["Corporate events and trade shows", "Employer branding", "Recruitment", "AI agents (Claude)", "HTML, CSS and JavaScript"] }
  ],
  es: [
    { g: "Contenido y diseño", i: ["Canva", "Adobe Premiere Pro", "Adobe Photoshop", "Adobe Illustrator", "Copywriting"] },
    { g: "Canales y campañas", i: ["Meta Business Suite", "Meta Ads", "Mailchimp", "Shopify", "Gestión de redes sociales", "SEO"] },
    { g: "Datos y planificación", i: ["Google Analytics", "Microsoft Excel", "Microsoft 365", "Plan anual de marketing", "Informes de campaña"] },
    { g: "Operación", i: ["Eventos corporativos y ferias", "Employer branding", "Reclutamiento", "Agentes de IA (Claude)", "HTML, CSS y JavaScript"] }
  ]
};

/* ---------- Parte 04: a Fibrion em destaque ---------- */
const FIBRION = {
  pt: {
    titulo: "A operação de marketing de um distribuidor, construída de raiz",
    paras: [
      "A Fibrion Health Solutions distribui marcas de medicina estética e de medicina dentária em Portugal. Entrei quando não existia função de marketing: não havia estratégia, nem linha de comunicação, nem presença digital.",
      "Construí tudo. A estratégia e o calendário editorial, o design system e as normas de marca, as campanhas, as redes sociais, a loja online e o blogue, para várias marcas parceiras ao mesmo tempo.",
      "Acumulo também os Recursos Humanos, o que significa comunicação interna, acolhimento de novos colaboradores e a forma como a equipa vive a empresa. É aí que o employer branding começa, antes de ser uma campanha."
    ],
    marcos: [
      { t: "Estratégia e calendário", d: "Definidos de raiz e executados para várias marcas parceiras" },
      { t: "Design system", d: "Identidade e normas de marca, aplicadas de forma consistente em todos os canais" },
      { t: "Loja online e blogue", d: "Canais próprios criados e mantidos, do conteúdo à conversão" },
      { t: "Recursos Humanos", d: "Comunicação interna, acolhimento e employer branding a partir de dentro" }
    ]
  },
  en: {
    titulo: "A distributor's marketing operation, built from the ground up",
    paras: [
      "Fibrion Health Solutions distributes aesthetic medicine and dental brands in Portugal. I joined when there was no marketing function: no strategy, no communication line, no digital presence.",
      "I built all of it. The strategy and the editorial calendar, the design system and brand guidelines, the campaigns, the social channels, the online store and the blog, across several partner brands at once.",
      "I also lead Human Resources, which means internal communication, onboarding and the way the team experiences the company. That is where employer branding starts, long before it becomes a campaign."
    ],
    marcos: [
      { t: "Strategy and calendar", d: "Defined from scratch and run across several partner brands" },
      { t: "Design system", d: "Identity and brand guidelines, applied consistently across every channel" },
      { t: "Online store and blog", d: "Owned channels created and maintained, from content to conversion" },
      { t: "Human Resources", d: "Internal communication, onboarding and employer branding from the inside" }
    ]
  },
  es: {
    titulo: "La operación de marketing de un distribuidor, construida desde la raíz",
    paras: [
      "Fibrion Health Solutions distribuye marcas de medicina estética y odontología en Portugal. Entré cuando no existía función de marketing: no había estrategia, ni línea de comunicación, ni presencia digital.",
      "Lo construí todo. La estrategia y el calendario editorial, el design system y las normas de marca, las campañas, las redes sociales, la tienda online y el blog, para varias marcas socias a la vez.",
      "Asumo también los Recursos Humanos, lo que significa comunicación interna, acogida de nuevos empleados y la forma en que el equipo vive la empresa. Ahí empieza el employer branding, antes de ser una campaña."
    ],
    marcos: [
      { t: "Estrategia y calendario", d: "Definidos desde cero y ejecutados para varias marcas socias" },
      { t: "Design system", d: "Identidad y normas de marca, aplicadas de forma consistente en todos los canales" },
      { t: "Tienda online y blog", d: "Canales propios creados y mantenidos, del contenido a la conversión" },
      { t: "Recursos Humanos", d: "Comunicación interna, acogida y employer branding desde dentro" }
    ]
  }
};

/* ---------- Parte 08: como este site foi feito ---------- */
const CODIGO = {
  pt: [
    { t: "Gerador de conteúdo", d: "Plataforma que produz conteúdo de forma automatizada a partir de uma linha editorial definida." },
    { t: "Prospeção no LinkedIn", d: "Aplicação com IA para encontrar e contactar perfis, construída para o meu próprio processo." },
    { t: "CRM e painéis de KPI", d: "Um CRM completo e dashboards em Excel, que uso para acompanhar campanhas e resultados." },
    { t: "Este site", d: "Portefólio de uma só página em HTML, CSS e JavaScript, feito na identidade da Mozantech." }
  ],
  en: [
    { t: "Content generator", d: "A platform that produces content automatically from a defined editorial line." },
    { t: "LinkedIn outreach", d: "An AI-powered app to find and contact profiles, built for my own process." },
    { t: "CRM and KPI dashboards", d: "A full CRM and dashboards in Excel, which I use to track campaigns and results." },
    { t: "This site", d: "A one-page portfolio in HTML, CSS and JavaScript, made in Mozantech's identity." }
  ],
  es: [
    { t: "Generador de contenido", d: "Plataforma que produce contenido de forma automatizada a partir de una línea editorial definida." },
    { t: "Prospección en LinkedIn", d: "Aplicación con IA para encontrar y contactar perfiles, construida para mi propio proceso." },
    { t: "CRM y paneles de KPI", d: "Un CRM completo y dashboards en Excel, que uso para seguir campañas y resultados." },
    { t: "Esta web", d: "Portafolio de una sola página en HTML, CSS y JavaScript, hecho en la identidad de Mozantech." }
  ]
};

/* ---------- Parte 02: o argumento ---------- */
const ARGUMENTO = {
  pt: {
    titulo: "Marketing que se vê, do plano anual ao chão da feira",
    paras: [
      "Há três anos que lidero o marketing na Fibrion, um distribuidor de marcas de medicina estética e dentária. Entrei quando a função não existia e construí tudo: estratégia, calendário editorial, design system, campanhas, loja online e blogue. Acumulo também os Recursos Humanos.",
      "Trabalho em stands do congresso da OMD desde 2013 e, desde 2023, apoio a operação e o design das empresas expositoras. Sei o que é transformar um plano numa experiência de que as pessoas se lembram, e manter a marca coerente da primeira publicação ao último aperto de mão.",
      "Não sou programador, mas uso agentes de IA para construir coisas que funcionam: um gerador de conteúdo, uma aplicação de prospeção no LinkedIn, um CRM e painéis de KPI. Este site é outra delas. Dá para falar a língua de uma software house e usar dados para melhorar cada iniciativa."
    ],
    bullets: [
      "Plano anual de marketing, da definição à execução e à leitura de resultados",
      "Eventos corporativos e feiras, do material visual à logística no local",
      "Employer branding a partir de dentro, porque também faço os Recursos Humanos"
    ]
  },
  en: {
    titulo: "Marketing you can see, from the annual plan to the exhibition floor",
    paras: [
      "For three years I have led marketing at Fibrion, a distributor of aesthetic medicine and dental brands. I joined when the function did not exist and built all of it: strategy, editorial calendar, design system, campaigns, online store and blog. I also lead Human Resources.",
      "I have worked on stands at the OMD congress since 2013 and, since 2023, I support the operations and design of the exhibiting companies. I know what it takes to turn a plan into an experience people remember, and to keep a brand consistent from the first post to the last handshake.",
      "I am not a programmer, but I use AI agents to build things that work: a content generator, a LinkedIn outreach app, a CRM and KPI dashboards. This site is another one. It means I can speak the language of a software house and use data to improve every initiative."
    ],
    bullets: [
      "An annual marketing plan, from definition through execution to reading the results",
      "Corporate events and trade shows, from visual materials to on-site logistics",
      "Employer branding from the inside, because I also run Human Resources"
    ]
  },
  es: {
    titulo: "Marketing que se ve, del plan anual al suelo de la feria",
    paras: [
      "Desde hace tres años lidero el marketing en Fibrion, un distribuidor de marcas de medicina estética y odontología. Entré cuando la función no existía y lo construí todo: estrategia, calendario editorial, design system, campañas, tienda online y blog. Asumo también los Recursos Humanos.",
      "Trabajo en stands del congreso de la OMD desde 2013 y, desde 2023, apoyo la operación y el diseño de las empresas expositoras. Sé lo que cuesta convertir un plan en una experiencia que la gente recuerda, y mantener la marca coherente desde la primera publicación hasta el último apretón de manos.",
      "No soy programador, pero uso agentes de IA para construir cosas que funcionan: un generador de contenido, una aplicación de prospección en LinkedIn, un CRM y paneles de KPI. Esta web es otra de ellas. Permite hablar el idioma de una software house y usar datos para mejorar cada iniciativa."
    ],
    bullets: [
      "Plan anual de marketing, de la definición a la ejecución y a la lectura de resultados",
      "Eventos corporativos y ferias, del material visual a la logística in situ",
      "Employer branding desde dentro, porque también llevo los Recursos Humanos"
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
