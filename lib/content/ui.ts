import type { Localized } from '../i18n';

/**
 * Interface copy. English (US) and Brazilian Portuguese are written
 * independently rather than translated word for word.
 */
export const ui = {
  en: {
    meta: {
      title: 'João Pedro Sanches, Full Stack Developer (Java, Spring Boot, React)',
      description:
        'Full stack developer in Florianópolis, Brazil. Java and Spring Boot, C#/.NET, React and Next.js. Experience in healthcare, payroll lending, instant payments and process automation.',
    },
    skip: 'Skip to content',
    project: {
      context: 'Context',
      architecture: 'How it works',
      fromCode: 'Code excerpt',
      decisions: 'Technical decisions',
      quality: 'Tests',
      limitations: 'Limitations',
      all: 'All projects',
      previous: 'Previous project',
      next: 'Next project',
      stack: 'Technologies',
      source: 'Source code',
      type: 'Type',
    },
    notFound: {
      title: 'This page doesn’t exist.',
      body: 'The link may be outdated, or the address was mistyped.',
      home: 'Back to the homepage',
    },
  },
  pt: {
    meta: {
      title: 'João Pedro Sanches, Desenvolvedor Full Stack (Java, Spring Boot, React)',
      description:
        'Desenvolvedor full stack em Florianópolis. Java e Spring Boot, C#/.NET, React e Next.js. Experiência em saúde, crédito consignado, pagamentos instantâneos e automação de processos.',
    },
    skip: 'Pular para o conteúdo',
    project: {
      context: 'Contexto',
      architecture: 'Como funciona',
      fromCode: 'Trecho do código',
      decisions: 'Decisões técnicas',
      quality: 'Testes',
      limitations: 'Limitações',
      all: 'Todos os projetos',
      previous: 'Projeto anterior',
      next: 'Próximo projeto',
      stack: 'Tecnologias',
      source: 'Código-fonte',
      type: 'Tipo',
    },
    notFound: {
      title: 'Esta página não existe.',
      body: 'O link pode estar desatualizado ou o endereço foi digitado errado.',
      home: 'Voltar para a página inicial',
    },
  },
} satisfies Localized<unknown>;
