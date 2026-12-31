import type { Localized } from '../i18n';
import { site } from '../site';

type Job = { role: string; company: string; when: string; about: string; bullets: string[]; stack: string; demo?: boolean };
type Project = { name: string; year?: string; text: string; bullets?: string[]; stack: string; links: { label: string; href: string }[] };
type Home = {
  role: string;
  summary: string[];
  resume: string;
  experience: { title: string; stack: string; jobs: Job[] };
  projects: { title: string; items: Project[] };
  skills: { title: string; rows: [string, string][] };
  education: { title: string; rows: [string, string][] };
  contact: { title: string; text: string; email: string };
};

const gh = (repo: string) => `${site.github}/${repo}`;

/** Homepage copy. It must match the resumes in public/cv; nothing here should be rounded up. */
export const home: Localized<Home> = {
  en: {
    role: 'Full Stack Developer, focused on Java and Spring Boot',
    summary: [
      'I develop APIs and web applications for business systems, with experience in healthcare, payroll lending and instant payments. I currently work on supplier onboarding for a B2B healthcare marketplace, using Java, Spring Boot and Next.js.',
      'Previously, I built more than 15 automation bots for partner banks at a payroll loan company. I started my career in quality assurance, and I also develop and maintain a rental platform in production.',
    ],
    resume: 'Download resume (PDF)',
    experience: {
      title: 'Experience',
      stack: 'Technologies',
      jobs: [
        {
          role: 'Full Stack Developer',
          company: 'Astro 7',
          when: 'September 2026 to present, remote',
          about:
            'I work on the supplier onboarding of a B2B healthcare marketplace. In this process, a buyer invites a supplier, who receives an individual link to register and gain access to the platform.',
          bullets: [
            'Development of REST APIs in Java and Spring Boot and of screens in Next.js and TypeScript.',
            'Back-end implementation of the invitation flow, with a unique hash-based link and invitation status for each supplier.',
            'Responsibility for the invitation flow for users who already have an account, on both front end and back end.',
            'Development of supplier management screens with bulk actions, filters and counters.',
            'Code review, CI/CD, and validation in QA and sandbox environments before each production release.',
          ],
          stack: 'Java, Spring Boot, Next.js, React, TypeScript',
        },
        {
          role: 'Software Developer',
          company: 'Facility Consignado',
          when: 'December 2025 to August 2026',
          about:
            'The company sells payroll loans through several partner banks. Each bank has its own system, with specific screens and rules, and the operation depended on manual data entry in each of them. I was responsible for automating that work.',
          bullets: [
            'Development of more than 15 bots, one for each partner bank, averaging 2 minutes per run.',
            'Automation of credit margin checks, loan application entry and, for some banks, report downloads.',
            'Mapping of each bank’s business rules and support for integrations with banking systems.',
            'Development and maintenance of internal systems in C# and Java, with some Python.',
          ],
          stack: 'C#, .NET, Java, Python, Selenium, Playwright, MySQL',
          demo: true,
        },
        {
          role: 'Software Developer',
          company: 'X.Digital Brasil',
          when: 'October to December 2025',
          about: 'I moved to the development team after four months in quality assurance at the same company.',
          bullets: [
            'Integration of Pix, the Brazilian instant payment system, and of payment webhooks through Efí Bank.',
            'Work with asynchronous queues to provision SSL certificates automatically.',
          ],
          stack: 'Node.js, React, TypeScript',
        },
        {
          role: 'QA and Support Analyst',
          company: 'X.Digital Brasil',
          when: 'June to October 2025',
          about: 'I was responsible for testing the platform and for the technical link between support and engineering.',
          bullets: [
            'Functional and regression testing, and automation of critical platform scenarios.',
            'Documentation of recurring errors, to speed up diagnosis between support and engineering.',
          ],
          stack: 'Playwright, Selenium, Postman',
        },
      ],
    },
    projects: {
      title: 'Projects',
      items: [
        {
          name: 'Your Home',
          text: 'Property rental platform for Florianópolis, in production, with rentals already closed through it. I am a partner in the business and responsible for all of the software.',
          bullets: [
            'Listing website with search by neighborhood, price and number of bedrooms.',
            'Internal CRM covering the process from first contact to signed rental.',
            'Rent calculator based on FipeZap market data.',
            'Infrastructure, deployment, transactional email and availability monitoring.',
          ],
          stack: 'C#, ASP.NET Core, React, PostgreSQL, Docker',
          links: [{ label: 'Visit the website', href: 'https://yourhomedigital.com.br' }],
        },
        {
          name: 'BankRadar',
          year: '2026',
          text: 'Application that collects credit rates published by the Central Bank of Brazil, stores them in a database and sends an email alert when a rate falls below a defined limit. Rate parsing and the alert rule are covered by automated tests.',
          stack: 'C#, .NET, Playwright, MySQL, xUnit',
          links: [
            { label: 'Technical details', href: '/projects/bankradar' },
            { label: 'Source code', href: gh('BankRadar') },
          ],
        },
        {
          name: 'Thoughts Manager',
          year: '2025',
          text: 'Web application with user accounts and personal notes. I fixed an access control flaw that allowed one user to edit another user’s notes, and wrote automated tests to prevent it from returning.',
          stack: 'Node.js, Express, MySQL',
          links: [
            { label: 'Technical details', href: '/projects/thoughts-manager' },
            { label: 'Source code', href: gh('toughts') },
          ],
        },
      ],
    },
    skills: {
      title: 'Skills',
      rows: [
        ['Back end', 'Java, Spring Boot, REST APIs, C#, .NET, Node.js, Python'],
        ['Front end', 'React, Next.js, TypeScript'],
        ['Databases', 'PostgreSQL, MySQL, SQL Server, Oracle SQL'],
        ['Infrastructure', 'Docker, AWS (EC2, S3, IAM), GitHub Actions, CI/CD, Git'],
        ['Testing', 'Playwright, Selenium, Postman'],
      ],
    },
    education: {
      title: 'Education and languages',
      rows: [
        ['Degree', 'Bachelor’s in Information Systems, UNISUL. Expected completion in December 2027.'],
        ['Languages', 'Portuguese (native) and English (intermediate, with good reading and writing).'],
      ],
    },
    contact: { title: 'Contact', text: 'For professional inquiries, please get in touch by email or LinkedIn.', email: 'Email' },
  },
  pt: {
    role: 'Desenvolvedor Full Stack, com foco em Java e Spring Boot',
    summary: [
      'Desenvolvo APIs e aplicações web para sistemas de negócio, com experiência nas áreas de saúde, crédito consignado e pagamentos instantâneos. Atualmente trabalho no onboarding de fornecedores de um marketplace B2B de saúde, com Java, Spring Boot e Next.js.',
      'Antes disso, desenvolvi mais de 15 robôs de automação para bancos parceiros de uma empresa de crédito consignado. Iniciei a carreira em qualidade de software e também desenvolvo e mantenho uma plataforma de aluguel em produção.',
    ],
    resume: 'Baixar currículo (PDF)',
    experience: {
      title: 'Experiência profissional',
      stack: 'Tecnologias',
      jobs: [
        {
          role: 'Desenvolvedor Full Stack',
          company: 'Astro 7',
          when: 'Setembro de 2026 até o momento, remoto',
          about:
            'Atuo no onboarding de fornecedores de um marketplace B2B de saúde. Nesse processo, o comprador convida um fornecedor, que recebe um link individual para se cadastrar e ter acesso à plataforma.',
          bullets: [
            'Desenvolvimento de APIs REST em Java e Spring Boot e de telas em Next.js e TypeScript.',
            'Implementação, no back-end, do fluxo de convite, com link único por hash e consulta de status por fornecedor.',
            'Responsabilidade pelo fluxo de convite para usuários que já possuem conta, no front-end e no back-end.',
            'Desenvolvimento das telas de gestão de fornecedores, com ações em massa, filtros e contadores.',
            'Code review, CI/CD e validação em ambientes de QA e sandbox antes de cada entrega em produção.',
          ],
          stack: 'Java, Spring Boot, Next.js, React, TypeScript',
        },
        {
          role: 'Desenvolvedor de Software',
          company: 'Facility Consignado',
          when: 'Dezembro de 2025 a agosto de 2026',
          about:
            'A empresa comercializa crédito consignado por meio de diversos bancos parceiros. Cada banco possui um sistema próprio, com telas e regras específicas, e a operação dependia de digitação manual em cada um deles. Fui responsável por automatizar esse trabalho.',
          bullets: [
            'Desenvolvimento de mais de 15 robôs, um para cada banco parceiro, com tempo médio de 2 minutos por execução.',
            'Automação da consulta de margem, da digitação de propostas e, em alguns bancos, do download de relatórios.',
            'Mapeamento das regras de negócio de cada banco e suporte a integrações com sistemas bancários.',
            'Desenvolvimento e manutenção de sistemas internos em C# e Java, com apoio de Python.',
          ],
          stack: 'C#, .NET, Java, Python, Selenium, Playwright, MySQL',
          demo: true,
        },
        {
          role: 'Desenvolvedor de Software',
          company: 'X.Digital Brasil',
          when: 'Outubro a dezembro de 2025',
          about: 'Passei para o time de desenvolvimento após quatro meses na área de qualidade da mesma empresa.',
          bullets: [
            'Integração de pagamentos via Pix e de webhooks de pagamento com o Efí Bank.',
            'Trabalho com filas assíncronas para provisionar certificados SSL automaticamente.',
          ],
          stack: 'Node.js, React, TypeScript',
        },
        {
          role: 'Analista de QA e Suporte',
          company: 'X.Digital Brasil',
          when: 'Junho a outubro de 2025',
          about: 'Fui responsável pelos testes da plataforma e pela interface técnica entre o suporte e a engenharia.',
          bullets: [
            'Execução de testes funcionais e regressivos e automação de cenários críticos da plataforma.',
            'Documentação de erros recorrentes, para agilizar o diagnóstico entre suporte e engenharia.',
          ],
          stack: 'Playwright, Selenium, Postman',
        },
      ],
    },
    projects: {
      title: 'Projetos',
      items: [
        {
          name: 'Your Home',
          text: 'Plataforma de aluguel de imóveis em Florianópolis, em produção e com contratos já fechados. Sou sócio do negócio e responsável por todo o software.',
          bullets: [
            'Site de imóveis com busca por bairro, valor e número de quartos.',
            'CRM interno, que cobre o processo do primeiro contato até o aluguel fechado.',
            'Calculadora de aluguel com dados de mercado da FipeZap.',
            'Infraestrutura, deploy, e-mail transacional e monitoramento de disponibilidade.',
          ],
          stack: 'C#, ASP.NET Core, React, PostgreSQL, Docker',
          links: [{ label: 'Visitar o site', href: 'https://yourhomedigital.com.br' }],
        },
        {
          name: 'BankRadar',
          year: '2026',
          text: 'Aplicação que coleta as taxas de crédito publicadas pelo Banco Central, grava em banco de dados e envia um alerta por e-mail quando uma taxa fica abaixo do limite definido. A leitura das taxas e a regra de alerta têm testes automatizados.',
          stack: 'C#, .NET, Playwright, MySQL, xUnit',
          links: [
            { label: 'Detalhes técnicos', href: '/projects/bankradar' },
            { label: 'Código-fonte', href: gh('BankRadar') },
          ],
        },
        {
          name: 'Thoughts Manager',
          year: '2025',
          text: 'Aplicação web com contas de usuário e anotações pessoais. Corrigi uma falha de controle de acesso que permitia a um usuário editar anotações de outro e escrevi testes automatizados para evitar que ela volte a ocorrer.',
          stack: 'Node.js, Express, MySQL',
          links: [
            { label: 'Detalhes técnicos', href: '/projects/thoughts-manager' },
            { label: 'Código-fonte', href: gh('toughts') },
          ],
        },
      ],
    },
    skills: {
      title: 'Competências técnicas',
      rows: [
        ['Back-end', 'Java, Spring Boot, APIs REST, C#, .NET, Node.js, Python'],
        ['Front-end', 'React, Next.js, TypeScript'],
        ['Bancos de dados', 'PostgreSQL, MySQL, SQL Server, Oracle SQL'],
        ['Infraestrutura', 'Docker, AWS (EC2, S3, IAM), GitHub Actions, CI/CD, Git'],
        ['Testes', 'Playwright, Selenium, Postman'],
      ],
    },
    education: {
      title: 'Formação e idiomas',
      rows: [
        ['Graduação', 'Bacharelado em Sistemas de Informação, UNISUL. Conclusão prevista para dezembro de 2027.'],
        ['Idiomas', 'Português (nativo) e inglês (intermediário, com boa leitura e escrita).'],
      ],
    },
    contact: { title: 'Contato', text: 'Para contato profissional, escreva por e-mail ou pelo LinkedIn.', email: 'E-mail' },
  },
};
