import type { JourneyItem } from "./types";

export const journey: JourneyItem[] = [
  {
    id: "sidia",
    type: "work",
    start: "2026-06",
    title: {
      pt: "Estagiário em Testes e Desenvolvimento",
      en: "Test & Development Intern",
    },
    organization: "Sidia",
    location: { pt: "Manaus, AM — Brasil", en: "Manaus, AM — Brazil" },
    description: {
      pt: "Meu primeiro emprego na área. Entrei como estagiário em Testes e Desenvolvimento no time QA PL da Sidia, onde estou aprendendo como o software é construído e validado no dia a dia de uma empresa.",
      en: "My first job in tech. I joined Sidia's QA PL team as a Test & Development intern, where I'm learning how software is built and validated day to day inside a company.",
    },
  },
  {
    id: "valencia-college",
    type: "education",
    start: "2023-08",
    end: "2024-05",
    title: {
      pt: "Computer Programming and Analysis",
      en: "Computer Programming and Analysis",
    },
    organization: "Valencia College",
    location: { pt: "Orlando, FL — EUA", en: "Orlando, FL — USA" },
    description: {
      pt: "Passei dois semestres em Orlando, nos Estados Unidos, estudando Computer Programming and Analysis no Valencia College. Foi a chance de aprofundar a base em programação e análise de sistemas estudando em inglês, em outro país, com uma rotina e um jeito de aprender bem diferentes do que eu conhecia.",
      en: "I spent two semesters in Orlando, in the United States, studying Computer Programming and Analysis at Valencia College. It was a chance to deepen my foundation in programming and systems analysis while studying in English, in another country, with a routine and a way of learning quite different from what I knew.",
    },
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
    location: { pt: "Manaus, AM — Brasil", en: "Manaus, AM — Brazil" },
    description: {
      pt: "Onde tudo começou. Entrei em Ciência da Computação na UniNorte, em Manaus, e foi na faculdade que a programação deixou de ser curiosidade e virou caminho: algoritmos, estruturas de dados, engenharia de software e os primeiros projetos em equipe. Conclusão prevista para junho de 2028.",
      en: "Where it all began. I started Computer Science at UniNorte, in Manaus, and it was in college that programming went from curiosity to a path: algorithms, data structures, software engineering and my first team projects. Expected to graduate in June 2028.",
    },
  },
];
