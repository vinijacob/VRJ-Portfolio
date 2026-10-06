import type { Localized } from "@/i18n";
import type { CookiePolicySection, StoredPreference } from "./types";

export const cookiePolicyUpdatedAt: Localized = {
  pt: "6 de outubro de 2026",
  en: "October 6, 2026",
};

const untilCleared: Localized = {
  pt: "Até você limpar os dados do site",
  en: "Until you clear the site data",
};

const preferenceCategory: Localized = {
  pt: "Preferência (opcional)",
  en: "Preference (optional)",
};

export const storedPreferences: StoredPreference[] = [
  {
    key: "cookie-consent",
    purpose: {
      pt: "Guarda sua resposta ao aviso de cookies, para ele não aparecer de novo.",
      en: "Keeps your answer to the cookie notice, so it doesn't show up again.",
    },
    category: { pt: "Essencial", en: "Essential" },
    duration: untilCleared,
  },
  {
    key: "lang",
    purpose: {
      pt: "Lembra o idioma escolhido (PT ou EN).",
      en: "Remembers the chosen language (PT or EN).",
    },
    category: preferenceCategory,
    duration: untilCleared,
  },
  {
    key: "theme",
    purpose: {
      pt: "Lembra o tema escolhido (claro ou escuro).",
      en: "Remembers the chosen theme (light or dark).",
    },
    category: preferenceCategory,
    duration: untilCleared,
  },
];

export const cookiePolicySections: CookiePolicySection[] = [
  {
    id: "what-are-cookies",
    title: { pt: "O que são cookies", en: "What cookies are" },
    paragraphs: [
      {
        pt: "Cookies são pequenos arquivos que um site grava no seu navegador. O armazenamento local (localStorage) é um recurso parecido: guarda informações só no seu dispositivo e não as envia ao servidor.",
        en: "Cookies are small files a website saves in your browser. Local storage (localStorage) is a similar feature: it keeps information only on your device and doesn't send it to the server.",
      },
    ],
  },
  {
    id: "how-this-site-uses-them",
    title: { pt: "Como este site os usa", en: "How this site uses them" },
    paragraphs: [
      {
        pt: "Este site não grava cookies. Não há ferramentas de análise, publicidade ou rastreamento, nem conteúdo incorporado de terceiros, como vídeos, mapas ou botões de redes sociais. As fontes e as imagens são servidas pelo próprio site.",
        en: "This site doesn't set cookies. There are no analytics, advertising or tracking tools, and no embedded third-party content such as videos, maps or social media buttons. Fonts and images are served by the site itself.",
      },
      {
        pt: "O único armazenamento usado é o local, para os itens abaixo. Nenhum deles identifica você.",
        en: "The only storage used is local storage, for the items below. None of them identifies you.",
      },
    ],
    widget: "storageTable",
  },
  {
    id: "your-choice",
    title: { pt: "Sua escolha", en: "Your choice" },
    paragraphs: [
      {
        pt: "Se você aceitar, o idioma e o tema escolhidos ficam salvos neste navegador. Se recusar, eles valem só durante a visita e qualquer preferência salva antes é apagada; fica guardada apenas a sua resposta, para o aviso não aparecer de novo.",
        en: "If you accept, the chosen language and theme are saved in this browser. If you decline, they only last for the current visit and any previously saved preference is deleted; only your answer is kept, so the notice doesn't show up again.",
      },
      {
        pt: "Você pode mudar de ideia a qualquer momento aqui, ou apagar tudo limpando os dados do site nas configurações do navegador.",
        en: "You can change your mind at any time here, or delete everything by clearing the site data in your browser settings.",
      },
    ],
    widget: "consentChoice",
  },
  {
    id: "hosting",
    title: { pt: "Hospedagem", en: "Hosting" },
    paragraphs: [
      {
        pt: "O site é hospedado na Vercel. Como qualquer servidor, ela pode registrar dados técnicos das requisições, como endereço IP e tipo de navegador, para segurança e funcionamento do serviço. Esses registros seguem a política de privacidade da própria Vercel.",
        en: "The site is hosted on Vercel. Like any server, it may log technical request data, such as IP address and browser type, for security and to run the service. Those logs follow Vercel's own privacy policy.",
      },
    ],
  },
  {
    id: "external-links",
    title: { pt: "Links externos", en: "External links" },
    paragraphs: [
      {
        pt: "Os links para GitHub, LinkedIn, Instagram e outros sites abrem páginas de terceiros, que têm as próprias políticas de cookies e de privacidade.",
        en: "Links to GitHub, LinkedIn, Instagram and other sites open third-party pages, which have their own cookie and privacy policies.",
      },
    ],
  },
  {
    id: "questions",
    title: { pt: "Dúvidas", en: "Questions" },
    paragraphs: [
      {
        pt: "Se tiver alguma dúvida sobre esta política, fale comigo pelos canais da página de contato.",
        en: "If you have any questions about this policy, reach me through the channels on the contact page.",
      },
    ],
  },
];
