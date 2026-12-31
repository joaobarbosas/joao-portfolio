import type { Localized } from '../i18n';
import { site } from '../site';

type Job = { role: string; company: string; when: string; about: string; bullets: string[]; stack: string; demo?: boolean };
export type Project = {
  name: string;
  year?: string;
  text: string;
  bullets?: string[];
  stack: string;
  links: { label: string; href: string }[];
  evidence?: 'bankradar' | 'thoughts';
};
type Home = {
  navLabel: string;
  nav: { experience: string; projects: string; contact: string };
  role: string;
  place: string;
  summary: string[];
  resume: string;
  experience: { title: string; stack: string; jobs: Job[] };
  projects: { title: string; shots: [string, string]; items: Project[] };
  skills: { title: string; rows: [string, string][] };
  education: { title: string; rows: [string, string][] };
  contact: { title: string; email: string };
};

const gh = (repo: string) => `${site.github}/${repo}`;

/** Homepage copy. It must match the resumes in public/cv; nothing here should be rounded up. */
export const home: Localized<Home> = {
  en: {
    navLabel: 'Sections',
    nav: { experience: 'Experience', projects: 'Projects', contact: 'Contact' },
    role: 'Full Stack Developer, focused on Java and Spring Boot',
    place: 'Florianópolis, Brazil (UTC-3)',
    summary: [
      'At Astro 7, I build Java and Spring Boot APIs and Next.js interfaces for supplier onboarding in a B2B healthcare marketplace.',
      'Before that, I built more than 15 bots that automated work in the systems of a payroll loan company’s partner banks. I also co-own Your Home, a rental platform in Florianópolis, and develop all of its software. I started my career in quality assurance.',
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
            'I work on supplier onboarding for a B2B healthcare marketplace. Buyers invite suppliers to join the platform, and I develop what happens between the invitation and the supplier’s first access.',
          bullets: [
            'I build REST APIs with Java and Spring Boot and user interfaces with Next.js and TypeScript.',
            'I implemented the back end of the invitation flow, which generates a unique hash-based link and tracks the invitation status of each supplier.',
            'I took ownership of the invitation flow for existing users, across the API and the front end.',
            'I developed the supplier management screens, with bulk actions, filters and counters.',
            'I take part in code reviews and in QA and sandbox validation before each production release.',
          ],
          stack: 'Java, Spring Boot, Next.js, React, TypeScript',
        },
        {
          role: 'Software Developer',
          company: 'Facility Consignado',
          when: 'December 2025 to August 2026',
          about:
            'The company sells payroll loans through several partner banks. Each bank has its own system, with its own screens and rules, and the team had to enter data by hand in each one. My job was to automate that work.',
          bullets: [
            'I built more than 15 bots, one for each partner bank, averaging 2 minutes per run.',
            'I automated credit margin checks, loan application entry and, for some banks, report downloads.',
            'I mapped each bank’s business rules and supported integrations with banking systems.',
            'I developed and maintained internal systems in C# and Java, with some Python.',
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
            'I integrated Pix, Brazil’s instant payment system, and its payment webhooks through Efí Bank.',
            'I worked with asynchronous queues to automate SSL certificate provisioning.',
          ],
          stack: 'Node.js, React, TypeScript',
        },
        {
          role: 'QA and Support Analyst',
          company: 'X.Digital Brasil',
          when: 'June to October 2025',
          about: 'I tested the platform and worked between the support and engineering teams.',
          bullets: [
            'I ran functional and regression tests and automated critical platform scenarios.',
            'I documented recurring errors to make them easier for both teams to diagnose.',
          ],
          stack: 'Playwright, Selenium, Postman',
        },
      ],
    },
    projects: {
      title: 'Projects',
      shots: [
        'Your Home homepage, with the property search over a photo of the Hercílio Luz bridge',
        'Search results with filters and rental listings',
      ],
      items: [
        {
          name: 'Your Home',
          text: 'A rental platform for Florianópolis, in production, with leases already closed through it. I co-own the business and develop all of the software.',
          bullets: [
            'Listing website with search by neighborhood, price and number of bedrooms.',
            'An internal CRM that tracks each inquiry from first contact to closed lease.',
            'Rent calculator based on FipeZap market data.',
            'Infrastructure, deployment, transactional email and uptime monitoring.',
          ],
          stack: 'C#, ASP.NET Core, React, PostgreSQL, Docker',
          links: [{ label: 'Visit the website', href: 'https://yourhomedigital.com.br' }],
        },
        {
          name: 'BankRadar',
          evidence: 'bankradar',
          year: '2026',
          text: 'Collects the credit rates published by the Central Bank of Brazil, stores them in a database and sends an email when a rate falls below a set limit. Rate parsing and the alert rule have automated tests; the data collection does not.',
          stack: 'C#, .NET, Playwright, MySQL, xUnit',
          links: [
            { label: 'Technical details', href: '/projects/bankradar' },
            { label: 'Source code', href: gh('BankRadar') },
          ],
        },
        {
          name: 'Thoughts Manager',
          evidence: 'thoughts',
          year: '2025',
          text: 'A web application with user accounts and personal notes. I fixed an access control flaw that allowed one user to edit another user’s notes, and wrote automated tests to prevent it from returning.',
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
    contact: { title: 'Contact', email: 'Email' },
  },
  pt: {
    navLabel: 'Seções',
    nav: { experience: 'Experiência', projects: 'Projetos', contact: 'Contato' },
    role: 'Desenvolvedor Full Stack, com foco em Java e Spring Boot',
    place: 'Florianópolis, Brasil (UTC-3)',
    summary: [
      'Na Astro 7, desenvolvo APIs em Java e Spring Boot e interfaces em Next.js para o cadastro de fornecedores de um marketplace B2B de saúde.',
      'Antes, criei mais de 15 robôs que automatizaram o trabalho nos sistemas dos bancos parceiros de uma empresa de crédito consignado. Também sou sócio da Your Home, plataforma de aluguel em Florianópolis, e desenvolvo todo o software. Comecei a carreira em qualidade de software.',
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
            'Trabalho no cadastro de fornecedores de um marketplace B2B de saúde. Os compradores convidam fornecedores para a plataforma, e eu desenvolvo o que acontece entre o envio do convite e o primeiro acesso.',
          bullets: [
            'Desenvolvo APIs REST em Java e Spring Boot e interfaces em Next.js e TypeScript.',
            'Implementei o back-end do fluxo de convite, que gera um link único por hash e informa o status do convite de cada fornecedor.',
            'Assumi o fluxo de convite para usuários que já têm conta, tanto na API quanto na interface.',
            'Desenvolvi as telas de gestão de fornecedores, com ações em massa, filtros e contadores.',
            'Participo das revisões de código e da validação em QA e sandbox antes de cada entrega em produção.',
          ],
          stack: 'Java, Spring Boot, Next.js, React, TypeScript',
        },
        {
          role: 'Desenvolvedor de Software',
          company: 'Facility Consignado',
          when: 'Dezembro de 2025 a agosto de 2026',
          about:
            'A empresa comercializa crédito consignado por meio de diversos bancos parceiros. Cada banco tem um sistema próprio, com telas e regras específicas, e a equipe precisava digitar os dados manualmente em cada um. Meu trabalho foi automatizar esse processo.',
          bullets: [
            'Criei mais de 15 robôs, um para cada banco parceiro, com tempo médio de 2 minutos por execução.',
            'Automatizei a consulta de margem, a digitação de propostas e, em alguns bancos, o download de relatórios.',
            'Mapeei as regras de negócio de cada banco e dei suporte a integrações com sistemas bancários.',
            'Desenvolvi e mantive sistemas internos em C# e Java, com apoio de Python.',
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
            'Integrei pagamentos via Pix e os webhooks de pagamento do Efí Bank.',
            'Trabalhei com filas assíncronas para provisionar certificados SSL automaticamente.',
          ],
          stack: 'Node.js, React, TypeScript',
        },
        {
          role: 'Analista de QA e Suporte',
          company: 'X.Digital Brasil',
          when: 'Junho a outubro de 2025',
          about: 'Testava a plataforma e fazia a ponte entre os times de suporte e engenharia.',
          bullets: [
            'Executei testes funcionais e regressivos e automatizei cenários críticos da plataforma.',
            'Documentei erros recorrentes para facilitar o diagnóstico pelos dois times.',
          ],
          stack: 'Playwright, Selenium, Postman',
        },
      ],
    },
    projects: {
      title: 'Projetos',
      shots: [
        'Página inicial da Your Home, com a busca de imóveis sobre uma foto da Ponte Hercílio Luz',
        'Resultados da busca, com filtros e imóveis para alugar',
      ],
      items: [
        {
          name: 'Your Home',
          text: 'Plataforma de aluguel de imóveis em Florianópolis, em produção e com contratos já fechados. Sou sócio do negócio e desenvolvo todo o software.',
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
          evidence: 'bankradar',
          year: '2026',
          text: 'Coleta as taxas de crédito publicadas pelo Banco Central, grava em banco de dados e envia um e-mail quando uma taxa fica abaixo do limite definido. A leitura das taxas e a regra de alerta têm testes automatizados; a coleta ainda não.',
          stack: 'C#, .NET, Playwright, MySQL, xUnit',
          links: [
            { label: 'Detalhes técnicos', href: '/projects/bankradar' },
            { label: 'Código-fonte', href: gh('BankRadar') },
          ],
        },
        {
          name: 'Thoughts Manager',
          evidence: 'thoughts',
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
    contact: { title: 'Contato', email: 'E-mail' },
  },
};
