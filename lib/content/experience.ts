import type { Locale, Localized } from '../i18n';

export const focusAreas = {
  enterprise: { en: 'Enterprise systems', pt: 'Sistemas empresariais' },
  backend: { en: 'Backend', pt: 'Backend' },
  frontend: { en: 'Frontend', pt: 'Frontend' },
  apis: { en: 'REST APIs', pt: 'APIs REST' },
  integrations: { en: 'System integrations', pt: 'Integração de sistemas' },
  financial: { en: 'Financial systems', pt: 'Sistemas financeiros' },
  payments: { en: 'Payments', pt: 'Pagamentos' },
  automation: { en: 'Automation', pt: 'Automação' },
  qa: { en: 'QA & testing', pt: 'QA e testes' },
} satisfies Record<string, Localized<string>>;

export type FocusArea = keyof typeof focusAreas;

export type Experience = {
  id: string;
  company: string;
  /** The company the work is delivered for, when different from the employer. */
  client?: string;
  /** 'YYYY-MM' */
  start: string;
  /** 'YYYY-MM'; null = current position */
  end: string | null;
  role: Localized<string>;
  domain: Localized<string>;
  summary: Localized<string>;
  focus: FocusArea[];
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
    client: 'Bionexo',
    start: '2026-09',
    end: null,
    role: { en: 'Full Stack Developer · Contract', pt: 'Desenvolvedor Full Stack · Contrato' },
    domain: { en: 'B2B healthcare technology', pt: 'Tecnologia B2B para saúde' },
    summary: {
      en: 'Enterprise B2B healthcare applications for Bionexo, working across backend and frontend: services in Java/Spring Boot and C#/.NET, interfaces in React, business logic on Oracle Database, and REST APIs and integrations between internal and external systems.',
      pt: 'Aplicações empresariais B2B de saúde para a Bionexo, com atuação no backend e no frontend: serviços em Java/Spring Boot e C#/.NET, interfaces em React, regras de negócio no Oracle Database, e APIs REST e integrações entre sistemas internos e externos.',
    },
    focus: ['enterprise', 'backend', 'frontend', 'apis', 'integrations'],
    stack: ['Java', 'Spring Boot', 'C#', '.NET', 'React', 'Oracle Database', 'REST APIs'],
  },
  {
    id: 'facility',
    company: 'Facility Consignado',
    start: '2025-12',
    end: '2026-08',
    role: { en: 'Software Developer', pt: 'Desenvolvedor de Software' },
    domain: { en: 'Financial services', pt: 'Serviços financeiros' },
    summary: {
      en: 'Financial systems and internal applications, banking integrations, and browser automation for operational processes.',
      pt: 'Sistemas financeiros e aplicações internas, integrações bancárias e automação de navegador para processos operacionais.',
    },
    focus: ['financial', 'backend', 'integrations', 'automation'],
    stack: ['C#', '.NET', 'Java', 'SQL', 'Selenium', 'Playwright'],
  },
  {
    id: 'xdigital',
    company: 'X.Digital Brasil',
    start: '2025-06',
    end: '2025-12',
    role: { en: 'Software Developer · previously QA', pt: 'Desenvolvedor de Software · antes QA' },
    domain: { en: 'Payments', pt: 'Pagamentos' },
    summary: {
      en: 'Full stack features in Node.js, React and TypeScript, including Efí Bank and Pix payment integrations with webhooks. Started on the QA team before moving into development.',
      pt: 'Funcionalidades full stack com Node.js, React e TypeScript, incluindo integrações de pagamento com Efí Bank e Pix via webhooks. Comecei no time de QA antes de passar para o desenvolvimento.',
    },
    focus: ['backend', 'frontend', 'payments', 'integrations', 'qa'],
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
