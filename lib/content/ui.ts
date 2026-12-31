import type { Localized } from '../i18n';

/**
 * Interface copy. English (US) and Brazilian Portuguese are written
 * independently rather than translated word for word.
 */
export const ui = {
  en: {
    meta: {
      title: "João Pedro Sanches, Full Stack Developer (Java, Spring Boot, React)",
      description: "Full stack developer in Florianópolis, Brazil. Java and Spring Boot, C#/.NET, React and Next.js. Wrote more than 15 automation bots for a payroll loan company and runs a rental platform in production.",
    },
    skip: 'Skip to content',
    project: {
      context: 'Context',
      architecture: 'How it works',
      fromCode: 'From the code',
      decisions: 'Why I did it this way',
      quality: 'Tests',
      limitations: 'What it doesn’t do',
      others: 'Other projects',
    },
    notFound: {
      title: 'This page doesn’t exist.',
      body: 'The link may be outdated, or the address was mistyped.',
      home: 'Back to the homepage',
    },
  },
  pt: {
    meta: {
      title: "João Pedro Sanches, Desenvolvedor Full Stack (Java, Spring Boot, React)",
      description: "Desenvolvedor full stack em Florianópolis. Java e Spring Boot, C#/.NET, React e Next.js. Escreveu mais de 15 robôs de automação para uma empresa de crédito consignado e mantém uma plataforma de aluguel em produção.",
    },
    skip: 'Pular para o conteúdo',
    project: {
      context: 'Contexto',
      architecture: 'Como funciona',
      fromCode: 'Um trecho',
      decisions: 'Por que fiz assim',
      quality: 'Testes',
      limitations: 'O que ele não faz',
      others: 'Outros projetos',
    },
    notFound: {
      title: 'Esta página não existe.',
      body: 'O link pode estar desatualizado ou o endereço foi digitado errado.',
      home: 'Voltar para a página inicial',
    },
  },
} satisfies Localized<unknown>;

export type UI = (typeof ui)['en'];
