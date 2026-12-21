import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "klf-consultoria",
    name: "KLF Consultoria & Treinamento",
    role: {
      pt: "Desenvolvimento full-stack · plataforma para empresa",
      en: "Full-stack development · company platform",
    },
    description: {
      pt: "Plataforma web de uma empresa de consultoria e treinamento, com portfólio, blog, vitrine de serviços e feed do Instagram. Inclui avaliações anônimas por QR Code para os participantes dos treinamentos e um painel administrativo com login em dois fatores, resultados (médias e NPS) e exportação para Excel e PDF.",
      en: "Web platform for a consulting and training company, with portfolio, blog, services showcase and Instagram feed. It includes anonymous QR Code evaluations for training participants and an admin panel with two-factor login, results (averages and NPS) and Excel and PDF export.",
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "C#",
      ".NET 10",
      "PostgreSQL",
    ],
    repoUrl: "https://github.com/vinijacob/KLF_Consultoria_-_Treinamento",
    start: "2026-09",
  },
  {
    id: "mare",
    name: "Maré",
    role: {
      pt: "App iOS nativo · projeto de estudo",
      en: "Native iOS app · learning project",
    },
    description: {
      pt: "Diário de humor para iOS, porque o humor vai e vem como a maré. A cada dia você registra como está se sentindo, adiciona uma nota e acompanha o histórico. Desenvolvido no Xcode com SwiftUI e SwiftData, com os dados salvos localmente no dispositivo.",
      en: "A mood diary for iOS, because moods come and go like the tide. Each day you log how you feel, add a note and follow your history. Built in Xcode with SwiftUI and SwiftData, with data stored locally on the device.",
    },
    stack: ["Swift", "SwiftUI", "SwiftData", "Xcode", "iOS"],
    repoUrl: "https://github.com/vinijacob/mare-app",
    start: "2026-09",
    end: "2026-09",
  },
  {
    id: "cidade-esperta",
    name: "Cidade Esperta",
    role: {
      pt: "App mobile · projeto de extensão universitária",
      en: "Mobile app · university outreach project",
    },
    description: {
      pt: "Aplicativo educativo para crianças e adolescentes, em que os usuários ajudam uma cidade a resolver problemas por meio de desafios de lógica e programação. A proposta é tornar o aprendizado de programação simples, visual e divertido.",
      en: "An educational app for children and teenagers in which users help a city solve problems through logic and programming challenges. The goal is to make learning to code simple, visual and fun.",
    },
    stack: ["React Native", "Expo", "TypeScript"],
    repoUrl: "https://github.com/vinijacob/CidadeEsperta",
    start: "2026-09",
    end: "2026-09",
  },
  {
    id: "estudar-ja",
    name: "EstudarJá",
    role: {
      pt: "App mobile · projeto acadêmico",
      en: "Mobile app · academic project",
    },
    description: {
      pt: "Aplicativo de flashcards com revisão espaçada, que decide automaticamente quando cada cartão deve aparecer de novo. Feito para a disciplina de Paradigmas da Programação, combina os paradigmas imperativo, orientado a objetos, funcional e lógico.",
      en: "A flashcard app with spaced repetition that automatically decides when each card should show up again. Built for a Programming Paradigms course, it combines the imperative, object-oriented, functional and logic paradigms.",
    },
    stack: ["React Native", "Expo", "TypeScript"],
    repoUrl: "https://github.com/vinijacob/EstudarJa",
    start: "2026-09",
    end: "2026-09",
  },
  {
    id: "nerd-estranho",
    name: "Nerd Estranho",
    role: {
      pt: "Desenvolvimento full-stack · projeto solo",
      en: "Full-stack development · solo project",
    },
    description: {
      pt: "Blog sobre cultura geek, com notícias, filmes e séries, desenvolvido de ponta a ponta. Tem autenticação, gerenciamento de posts e comentários, moderação de conteúdo, suporte a Markdown e integrações com Instagram, YouTube, Spotify, Deezer e Apple Music.",
      en: "A geek culture blog covering news, movies and series, built end to end. It features authentication, post and comment management, content moderation, Markdown support and integrations with Instagram, YouTube, Spotify, Deezer and Apple Music.",
    },
    stack: ["React", "JavaScript", "C#", ".NET 9", "MySQL"],
    repoUrl: "https://github.com/vinijacob/nerdestranho-blog",
    demoUrl: "https://nerdestranho.com.br",
    start: "2025-07",
    end: "2025-12",
  },
  {
    id: "a-pets",
    name: "A.Pets",
    role: {
      pt: "Engenheiro frontend · projeto acadêmico",
      en: "Frontend engineer · academic project",
    },
    description: {
      pt: "Protótipo de aplicativo mobile: uma rede social para adoção e doação de pets que conecta usuários a ONGs de proteção animal. Contribuí no planejamento do produto, na arquitetura, na escolha da stack e no apoio ao design de UI/UX.",
      en: "A mobile app prototype: a social network for pet adoption and donation that connects users with animal protection NGOs. I contributed to product planning, architecture, stack selection and UI/UX design support.",
    },
    stack: ["Angular", "Angular Material", "TypeScript", "SCSS"],
    repoUrl: "https://github.com/vinijacob/A.Pets",
    start: "2025-02",
    end: "2025-06",
  },
];
