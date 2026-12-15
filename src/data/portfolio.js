// Fonte única de conteúdo do portfólio. Editar aqui atualiza todas as seções.

export const profile = {
  name: 'Willian Rafael',
  role: 'Desenvolvedor Front-End',
  location: 'Nova Odessa, SP',
  github: 'https://github.com/Wiiur',
  linkedin: 'https://www.linkedin.com/in/willian-rafael-0a6526263',
  pitch:
    'Construo interfaces em React e TypeScript com a bagagem de quem sustenta ' +
    'sistemas críticos em produção: diagnóstico rápido, código organizado e ' +
    'atenção ao que acontece depois do deploy.',
};

export const facts = [
  { label: 'Agora', value: 'Suporte N3 e integrações na Now Fibra, desde agosto de 2023' },
  { label: 'Formação', value: 'Ciência da Computação na FAM — conclusão em dezembro de 2026' },
  { label: 'Base', value: 'Nova Odessa, SP · remoto ou híbrido na região de Campinas' },
  { label: 'Idiomas', value: 'Inglês iniciante, avançando para o intermediário · Espanhol intermediário' },
];

export const tickerSkills = [
  'React', 'TypeScript', 'Next.js', 'JavaScript', 'Tailwind CSS', 'REST APIs',
  'Node.js', 'PostgreSQL', 'Python', 'Git & GitHub', 'Figma',
];

export const aboutParagraphs = [
  'Sou desenvolvedor front-end e trabalho desde 2023 na Now Fibra, provedora de ' +
    'internet, no suporte N3 e em integrações. É o nível que recebe o problema ' +
    'quando ninguém mais resolveu: diagnosticar rede, sistema e integração sob ' +
    'pressão, com o cliente esperando. Essa rotina virou meu jeito de programar — ' +
    'entender a causa antes de mexer no sintoma.',
  'No front-end, trabalho com React, Next.js e TypeScript, HTML semântico, CSS ' +
    'moderno e consumo de APIs REST. Também transito pelo back-end quando o ' +
    'projeto pede: Node.js, SQL (PostgreSQL/MySQL) e automações em Python. ' +
    'Estou concluindo Ciência da Computação na FAM, em dezembro de 2026.',
  'Fora do trabalho formal, coloco produto no ar: um SaaS de fonoaudiologia em ' +
    'beta fechado e bio sites para negócios locais da região, do desenho no ' +
    'Figma ao deploy. Busco uma posição de desenvolvimento onde eu possa ' +
    'crescer com um time experiente — e entregar desde o primeiro mês.',
];

export const timeline = [
  {
    period: '2023 — hoje',
    title: 'Now Fibra · Suporte N3 e integrações',
    text: 'Diagnóstico avançado, troubleshooting de redes, monitoramento de sistemas críticos e integrações entre plataformas.',
  },
  {
    period: '2026',
    title: 'VoxIntelligence no ar (beta fechado)',
    text: 'SaaS para clínicas de fonoaudiologia: prontuário, editor de relatórios e Voice Lab, com React, FastAPI e MongoDB.',
  },
  {
    period: '2025 — hoje',
    title: 'Bio sites para negócios locais',
    text: 'Páginas rápidas e diretas para clínicas e comércios da região, pensadas para converter visita em conversa no WhatsApp.',
  },
  {
    period: 'Dez/2026',
    title: 'Ciência da Computação · FAM',
    text: 'Conclusão da graduação, conciliada com o trabalho em tempo integral desde o início do curso.',
  },
];

export const skillGroups = [
  {
    title: 'Front-end',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML semântico', 'CSS moderno', 'Tailwind CSS', 'Acessibilidade'],
  },
  {
    title: 'Back-end e dados',
    skills: ['Node.js', 'REST APIs', 'SQL', 'PostgreSQL', 'MySQL', 'Python (automação)'],
  },
  {
    title: 'Ferramentas e processo',
    skills: ['Git & GitHub', 'Figma', 'Vercel', 'Netlify', 'Supabase', 'Troubleshooting N3'],
  },
];

export const featuredProject = {
  name: 'VoxIntelligence',
  status: 'Beta fechado · v0.12.0-beta',
  description:
    'SaaS para clínicas de fonoaudiologia que organiza pacientes, sessões e ' +
    'relatórios em um só lugar. O coração do produto é o editor de relatórios ' +
    'clínicos e o Voice Lab, área de análise de voz. Nasceu de um problema real ' +
    'de consultório e hoje roda em produção para um grupo fechado de teste, ' +
    'com dados fictícios enquanto o beta amadurece.',
  highlights: [
    'Editor de relatórios com estrutura clínica reutilizável',
    'Voice Lab para registro e análise de amostras de voz',
    'Isolamento de dados por clínica e rotas autenticadas',
  ],
  stack: ['React', 'FastAPI', 'MongoDB', 'Vercel', 'Render'],
  href: 'https://fonoaudiologa-ia-create.vercel.app/',
  cta: 'Ver a aplicação',
  note: 'Acesso restrito ao beta — a tela inicial é pública.',
};

export const projects = [
  {
    name: 'Bio site — Carla Ferreira',
    status: 'Cliente real · no ar',
    description:
      'Página de bio para uma fonoaudióloga especialista em voz, em Campinas. ' +
      'Limpa, rápida e direta: serviços, credibilidade e contato em uma tela, ' +
      'feita para o link da bio do Instagram.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    href: 'https://bio-carla-ferreira.netlify.app/',
  },
  {
    name: "Bio site — Mineiro's Jardinagem",
    status: 'Conceito demonstrativo',
    description:
      'Proposta de bio site para floricultura e jardinagem em Nova Odessa, com ' +
      'catálogo resumido e atalhos de contato. Demonstração criada para ' +
      'apresentação comercial.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    href: 'https://bio-mineiros-jardinagem.netlify.app',
  },
  {
    name: 'Bio site — A Rosa Cor',
    status: 'Conceito demonstrativo',
    description:
      'Proposta para um ateliê de flores naturais desidratadas em Americana: ' +
      'organizar loja, catálogo e contato em uma página só, com barra de ações ' +
      'fixa no mobile.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    href: 'https://bio-a-rosa-cor.netlify.app/',
  },
  {
    name: 'Bio site — Confeitaria Luitt',
    status: 'Conceito demonstrativo',
    description:
      'Proposta para confeitaria artesanal em Sumaré, com cardápio enxuto e ' +
      'pedido direto pelo WhatsApp. Demonstração criada para apresentação ' +
      'comercial.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    href: 'https://confeitaria-luitt-bio.netlify.app/',
  },
];

// Trabalhos antigos de estudo — mantidos como registro, sem destaque.
export const archiveProjects = [
  { name: 'Revah Clinic', detail: 'Site institucional · estudo', href: 'https://site-revah-clinic.netlify.app' },
  { name: 'Product Preview Card', detail: 'Desafio de layout HTML/CSS', href: 'https://wiiur.github.io/Solution-01/' },
  { name: '3-column layout', detail: 'Desafio de layout HTML/CSS', href: 'https://wiiur.github.io/Challenges01/' },
  { name: 'Trabalho Multimídia', detail: 'Site acadêmico HTML/CSS', href: 'https://wiiur.github.io/Trabalho-Multimidia/' },
];

export const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Contato', href: '#contato' },
];
