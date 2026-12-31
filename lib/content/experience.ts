import type { Locale, Localized } from '../i18n';

export type Experience = {
  id: string;
  company: string;
  /** 'YYYY-MM' */
  start: string;
  /** 'YYYY-MM'; null = current position */
  end: string | null;
  role: Localized<string>;
  summary: Localized<string>;
  stack: string[];
};

/**
 * Only information supplied by João or published on his GitHub profile.
 * Dates confirmed by João.
 */
export const experience: Experience[] = [
  {
    id: 'astro7',
    company: 'Astro 7',
    start: '2026-09',
    end: null,
    role: { en: 'Full Stack Developer, contract', pt: 'Desenvolvedor Full Stack, PJ' },
    summary: {
      en: 'I work on supplier onboarding for a B2B healthcare marketplace that operates across Latin America. Most of my time goes into the invitation flow and the screens around it: a buyer invites a supplier, who gets a unique link to finish signing up.\n\nOne story I took on both sides, API and interface: recognizing a person who is invited but already has an account. I also built the supplier screens with bulk actions, filters and live counters.',
      pt: 'Trabalho no onboarding de fornecedores de um marketplace B2B de saúde que opera na América Latina. A maior parte do meu tempo vai para o fluxo de convite e as telas em volta dele: o comprador convida um fornecedor, que recebe um link único para concluir o cadastro.\n\nAssumi uma das histórias dos dois lados, API e interface: reconhecer quem é convidado mas já tem conta. Também fiz as telas de fornecedores, com ações em massa, filtros e contadores.',
    },
    stack: ['Java', 'Spring Boot', 'C#', '.NET', 'Next.js', 'React', 'TypeScript', 'Oracle Database', 'REST APIs'],
  },
  {
    id: 'facility',
    company: 'Facility Consignado',
    start: '2025-12',
    end: '2026-08',
    role: { en: 'Software Developer', pt: 'Desenvolvedor de Software' },
    summary: {
      en: 'Payroll loans. Each partner bank had its own system, and the work in them was done by hand. I wrote a bot for each bank, more than 15 in total, with Selenium and Playwright. They checked credit margin and submitted loan applications, and some also downloaded reports. A run took about 2 minutes on average.\n\nI also maintained internal systems in C# and Java, with some Python.',
      pt: 'Crédito consignado. Cada banco parceiro tinha o seu sistema, e o trabalho neles era feito à mão. Escrevi um robô para cada banco, mais de 15 no total, com Selenium e Playwright. Eles consultavam margem e digitavam propostas, e alguns também baixavam relatórios. Uma execução levava em média 2 minutos.\n\nTambém mantive sistemas internos em C# e Java, com um pouco de Python.',
    },
    stack: ['C#', '.NET', 'Java', 'Python', 'MySQL', 'Selenium', 'Playwright'],
  },
  {
    id: 'xdigital',
    company: 'X.Digital Brasil',
    start: '2025-06',
    end: '2025-12',
    role: { en: 'QA, then Software Developer', pt: 'QA, depois Desenvolvedor' },
    summary: {
      en: 'I joined in QA and support, and moved to the development team after about four months. As a developer I worked on Pix payments and webhooks (Efí Bank) in Node.js, React and TypeScript.',
      pt: 'Entrei em QA e suporte e passei para o time de desenvolvimento depois de uns quatro meses. Como desenvolvedor, trabalhei com pagamentos Pix e webhooks (Efí Bank) em Node.js, React e TypeScript.',
    },
    stack: ['Node.js', 'React', 'TypeScript', 'Pix', 'Webhooks'],
  },
];

/** Formats 'YYYY-MM' as a short localized month: "Sep 2026" / "set. 2026". */
export function formatMonth(ym: string, locale: Locale): string {
  const [y, m] = ym.split('-').map(Number);
  const month = new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en-US', { month: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
  return `${month} ${y}`;
}
