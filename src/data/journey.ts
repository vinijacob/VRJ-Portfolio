import type { JourneyItem } from "./types";

export const journey: JourneyItem[] = [
  {
    id: "klf-consultoria",
    type: "project",
    start: "2026-09",
    title: { pt: "Desenvolvedor full-stack", en: "Full-stack developer" },
    organization: "KLF Consultoria & Treinamento",
    description: {
      pt: "Plataforma web para uma empresa de consultoria e treinamento, com site público, avaliações anônimas por QR Code e painel administrativo.",
      en: "Web platform for a consulting and training company, with a public site, anonymous QR Code evaluations and an admin panel.",
    },
    tags: ["Next.js", "TypeScript", ".NET 10", "PostgreSQL"],
  },
  {
    id: "mare",
    type: "project",
    start: "2026-09",
    title: { pt: "Desenvolvedor iOS", en: "iOS developer" },
    organization: "Maré",
    description: {
      pt: "App nativo de diário de humor para iOS, desenvolvido no Xcode para praticar SwiftUI e SwiftData.",
      en: "Native mood diary app for iOS, built in Xcode to practice SwiftUI and SwiftData.",
    },
    tags: ["Swift", "SwiftUI", "SwiftData", "Xcode"],
  },
  {
    id: "cidade-esperta",
    type: "project",
    start: "2026-09",
    title: { pt: "Desenvolvedor mobile", en: "Mobile developer" },
    organization: "Cidade Esperta",
    description: {
      pt: "Projeto de extensão da UniNorte: app educativo que ensina lógica e programação a crianças e adolescentes por meio de desafios.",
      en: "UniNorte outreach project: an educational app that teaches logic and programming to children and teenagers through challenges.",
    },
    tags: ["React Native", "Expo", "TypeScript"],
  },
  {
    id: "sidia",
    type: "work",
    start: "2026-06",
    title: {
      pt: "Estagiário em Testes e Desenvolvimento",
      en: "Test & Development Intern",
    },
    organization: "Sidia",
    description: {
      pt: "Estágio no time QA PL, atuando com testes e desenvolvimento.",
      en: "Internship on the QA PL team, working on testing and development.",
    },
  },
  {
    id: "nerd-estranho",
    type: "project",
    start: "2025-07",
    end: "2025-12",
    title: { pt: "Desenvolvedor full-stack", en: "Full-stack developer" },
    organization: "Nerd Estranho",
    description: {
      pt: "Projeto solo: blog sobre cultura geek desenvolvido de ponta a ponta, do backend em .NET ao frontend em React.",
      en: "Solo project: a geek culture blog built end to end, from the .NET backend to the React frontend.",
    },
    tags: ["React", "C#", ".NET 9", "MySQL"],
  },
  {
    id: "a-pets",
    type: "project",
    start: "2025-02",
    end: "2025-06",
    title: { pt: "Engenheiro frontend", en: "Frontend engineer" },
    organization: "A.Pets",
    description: {
      pt: "Protótipo de app mobile para adoção e doação de pets, desenvolvido em equipe com metodologias ágeis. Contribuí no planejamento do produto, na arquitetura e no design de UI/UX.",
      en: "Mobile app prototype for pet adoption and donation, built as a team using agile methods. I contributed to product planning, architecture and UI/UX design.",
    },
    tags: ["Angular", "TypeScript"],
  },
  {
    id: "uninorte",
    type: "education",
    start: "2022-02",
    title: {
      pt: "Bacharelado em Ciência da Computação",
      en: "Bachelor's in Computer Science",
    },
    organization: "UniNorte",
    description: {
      pt: "Base em algoritmos, estruturas de dados, engenharia de software, bancos de dados, redes e inteligência artificial, com vários projetos web e mobile em equipe. Conclusão prevista para junho de 2028.",
      en: "Foundation in algorithms, data structures, software engineering, databases, networks and artificial intelligence, with several team web and mobile projects. Expected to graduate in June 2028.",
    },
  },
];
