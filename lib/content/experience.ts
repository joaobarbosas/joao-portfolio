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
      en: 'Supplier onboarding for Bionexo’s B2B healthcare marketplace, built end to end: Next.js/React/TypeScript screens on top of Java/Spring Boot services, alongside a legacy C#/.NET system. Shipped an invite-based registration flow, where a supplier opens a secure link, creates a password and lands straight in the product; supplier management screens with bulk actions, filters and live counters; and multi-step onboarding integrated with an external identity provider. Trunk-based Git flow, code review, CI/CD and formal change approval before production.',
      pt: 'Onboarding de fornecedores do marketplace B2B de saúde da Bionexo, de ponta a ponta: telas em Next.js/React/TypeScript sobre serviços Java/Spring Boot, ao lado de um sistema legado em C#/.NET. Entreguei um fluxo de cadastro por convite, em que o fornecedor abre um link seguro, cria a senha e já entra no produto; telas de gestão de fornecedores com ações em massa, filtros e contadores ligados à API; e um onboarding em etapas integrado a um provedor de identidade externo. Fluxo Git trunk-based, code review, CI/CD e aprovação formal de mudança antes da produção.',
    },
    focus: ['enterprise', 'backend', 'frontend', 'apis', 'integrations'],
    stack: ['Java', 'Spring Boot', 'C#', '.NET', 'Next.js', 'React', 'TypeScript', 'Oracle Database', 'REST APIs'],
  },
  {
    id: 'facility',
    company: 'Facility Consignado',
    start: '2025-12',
    end: '2026-08',
    role: { en: 'Software Developer', pt: 'Desenvolvedor de Software' },
    domain: { en: 'Financial services', pt: 'Serviços financeiros' },
    summary: {
      en: 'Internal systems and process automation for credit operations in C#/.NET and Java, banking integrations, and browser automation with Playwright and Selenium that took manual steps off the operations team.',
      pt: 'Sistemas internos e automação de processos para operações de crédito em C#/.NET e Java, integrações bancárias e automação de navegador com Playwright e Selenium que tirou etapas manuais do time de operações.',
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
