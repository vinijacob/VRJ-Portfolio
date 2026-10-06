import type { Localized } from "@/i18n";
import type { Fact, Hobby } from "./types";

export const fullName = "Vinícius Ramos Jacob";

export const cvFile: Localized = {
  pt: "/cv/Vinicius_Ramos_Jacob_CV_PT.pdf",
  en: "/cv/Vinicius_Ramos_Jacob_CV_EN.pdf",
};

export const bio: Localized[] = [
  {
    pt: "Sou estudante de Ciência da Computação na UniNorte, em Manaus, e desde junho de 2026 sou estagiário de Testes e Desenvolvimento no time QA PL da Sidia.",
    en: "I'm a Computer Science student at UniNorte, in Manaus, and since June 2026 I've been a Test & Development intern on Sidia's QA PL team.",
  },
  {
    pt: "Gosto de construir aplicações web de ponta a ponta: da API em .NET e do banco de dados até a interface em React. Nos projetos acadêmicos e pessoais, também me envolvo com arquitetura, escolha de tecnologias e coordenação de equipe.",
    en: "I enjoy building web applications end to end: from the .NET API and the database to the React interface. In academic and personal projects I also get involved in architecture, technology choices and team coordination.",
  },
];

export const facts: Fact[] = [
  {
    id: "location",
    label: { pt: "Base", en: "Based in" },
    value: { pt: "Manaus, AM — Brasil", en: "Manaus, AM — Brazil" },
  },
  {
    id: "now",
    label: { pt: "Agora", en: "Now" },
    value: {
      pt: "Estagiário de Testes e Desenvolvimento na Sidia",
      en: "Test & Development intern at Sidia",
    },
  },
  {
    id: "education",
    label: { pt: "Formação", en: "Education" },
    value: {
      pt: "Ciência da Computação — UniNorte, 2022–2028 \nValencia College, 2023–2024",
      en: "Computer Science — UniNorte, 2022–2028 \nValencia College, 2023–2024",
    },
  },
  {
    id: "stack",
    label: { pt: "Stack", en: "Stack" },
    value: {
      pt: "React, TypeScript, C#/.NET, Swift/SwiftUI, Python/FastApi Node.js, PostgreSQL",
      en: "React, TypeScript, C#/.NET, Swift/SwiftUI, Python/FastApi Node.js, PostgreSQL",
    },
  },
];

export const hobbies: Hobby[] = [
  {
    id: "geek-culture",
    title: { pt: "Cultura geek", en: "Geek culture" },
    description: {
      pt: "Notícias, lançamentos e teorias. Gosto tanto que virou projeto: o Nerd Estranho.",
      en: "News, releases and fan theories. I like it so much it became a project: Nerd Estranho.",
    },
  },
  {
    id: "movies-series",
    title: { pt: "Filmes e séries", en: "Movies and series" },
    description: {
      pt: "Sempre com uma lista de coisas para assistir maior do que o tempo livre. Amo Doctor Who, Star Wars, Marvel e DC.",
      en: "Always with a watchlist longer than my free time. I love Doctor Who, Star Wars, Marvel and DC.",
    },
  },
  {
    id: "music",
    title: { pt: "Música", en: "Music" },
    description: {
      pt: "Trilha sonora fixa enquanto programo.",
      en: "The constant soundtrack while I code.",
    },
  },
  {
    id: "technology",
    title: { pt: "Tecnologia", en: "Technology" },
    description: {
      pt: "Curiosidade por ferramentas novas e por entender como as coisas funcionam por dentro.",
      en: "Curious about new tools and about how things work under the hood.",
    },
  },
  {
    id: "books",
    title: { pt: "Livros", en: "Books" },
    description: {
      pt: "Leitura constante e aprendizado contínuo.",
      en: "Constant reading and continuous learning.",
    },
  },
  {
    id: "writing",
    title: { pt: "Escrita", en: "Writing" },
    description: {
      pt: "Amo criar conteúdo e compartilhar ideias. Não vivo um mês sem escrever os roteiros mais malucos.",
      en: "I love creating content and sharing ideas. I can't live a month without writing the craziest screenplays.",
    },
  },
];
