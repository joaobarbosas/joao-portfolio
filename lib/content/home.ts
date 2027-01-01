import type { Localized } from '../i18n';
import { site } from '../site';

type Job = { role: string; company: string; when: string; about: string; bullets: [string, string][]; stack: string; demo?: boolean };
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
  nav: { about: string; experience: string; projects: string; skills: string };
  role: string;
  proof: string;
  place: string;
  about: { title: string; text: string[]; path: string };
  next: { experience: string; projects: string; skills: string };
  resume: string;
  experience: { title: string; stack: string; done: string; jobs: Job[] };
  projects: { title: string; freedomShot: string; photo: string; shots: [string, string]; items: Project[] };
  skills: { title: string; technical: string; rows: [string, string][]; personal: string; traits: [string, string][] };
  education: { title: string; rows: [string, string][] };
  contact: { title: string; email: string };
};

const gh = (repo: string) => `${site.github}/${repo}`;

/** Homepage copy. It must match the resumes in public/cv; nothing here should be rounded up. */
export const home: Localized<Home> = {
  en: {
    navLabel: 'Sections',
    nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills' },
    role: 'Java Software Engineer, with Spring Boot and full stack experience',
    proof:
      'I automated loan applications at more than 15 banks, cutting the time for each from 10 to 15 minutes to about\u00a02. Today I build the supplier onboarding of a healthcare marketplace.',
    place: 'Florianópolis, Brazil (UTC-3)',
    about: {
      title: 'About me',
      text: [
        'I am a Java software engineer with full stack experience, and I work on systems where a mistake directly affects the business, such as credit, payments, healthcare and the public sector.',
        'I started my career in software quality, testing what other people built, and that is where I learned to think about what can go wrong before writing the first line of code. Four months later I moved into development and, since then, I have taken on larger and larger responsibilities: first payment integrations, then the automation of the work done in more than 15 banks and, today, the supplier onboarding of a healthcare marketplace.',
        'In my own projects, I developed a rental platform that is now in production and a personal assistant with artificial intelligence, in Java, still in development. In them I take care of the whole software, from the database to the deployment, and that is why I try to understand the business as well as I understand the code. I am also completing a degree in Information Systems at UNISUL.',
      ],
      path: 'Career',
    },
    next: { experience: 'See experience', projects: 'See projects', skills: 'See skills' },
    resume: 'Download resume (PDF)',
    experience: {
      title: 'Experience',
      stack: 'Technologies',
      done: 'Key contributions',
      jobs: [
        {
          role: 'Full Stack Developer',
          company: 'Astro 7',
          when: 'September 2026 to present, remote',
          about:
            'I develop the supplier onboarding journey of a B2B healthcare marketplace, from the invitation sent by the buyer to the supplier’s first access to the platform.',
          bullets: [
            [
              'Supplier invitations',
              'I built the Java and Spring Boot back end that generates a unique hash-based link for each supplier and reports the status of every invitation.',
            ],
            [
              'Suppliers who already have an account',
              'I took ownership of this flow from the API to the interface, so that the system recognizes the existing registration instead of asking for a new one.',
            ],
            [
              'Supplier management',
              'I built Next.js screens with multiple selection, filters and counters, which let buyers act on several suppliers at once.',
            ],
            [
              'Delivery with quality',
              'I take part in code reviews and validate each change in QA and sandbox environments before it reaches production.',
            ],
          ],
          stack: 'Java, Spring Boot, Next.js, React, TypeScript',
        },
        {
          role: 'Software Developer',
          company: 'Facility Consignado',
          when: 'December 2025 to August 2026',
          about:
            'The company sells payroll loans through several partner banks, and the team had to enter the same data by hand in a different system for each bank. I was responsible for automating that work.',
          bullets: [
            [
              'From 10 to 15 minutes down to about 2',
              'I built more than 15 bots on my own, one for each partner bank, with C#, Selenium and Playwright. By hand, each application took 10 to 15 minutes, depending on the bank.',
            ],
            [
              'The process covered end to end',
              'The bots check the customer’s credit margin, enter the loan application and, at some banks, download the reports.',
            ],
            [
              'Business rules turned into code',
              'Each bank has its own screens, fields and requirements. I mapped those differences and handled them in each automation.',
            ],
            ['Internal systems', 'I developed and maintained the company’s C# and Java systems, with MySQL and some Python.'],
          ],
          stack: 'C#, .NET, Java, Python, Selenium, Playwright, MySQL',
          demo: true,
        },
        {
          role: 'Software Developer',
          company: 'X.Digital Brasil',
          when: 'October to December 2025',
          about: 'I moved from quality to the development team in four months and started building the platform I used to test.',
          bullets: [
            [
              'Instant payments',
              'I integrated Pix, Brazil’s instant payment system, through Efí Bank, including the webhooks that confirm each payment.',
            ],
            ['SSL certificates without manual work', 'I worked with asynchronous queues that provision certificates automatically.'],
          ],
          stack: 'Node.js, React, TypeScript',
        },
        {
          role: 'QA and Support Analyst',
          company: 'X.Digital Brasil',
          when: 'June to October 2025',
          about:
            'The company issues digital certificates and serves government agencies through public tenders. I was responsible for testing the platform and worked as the technical link between clients, support and engineering.',
          bullets: [
            [
              'Infrastructure and government agencies',
              'I configured digital certificates on servers through SSH and AWS, including for government agencies such as the Office of the President of Brazil. The company’s clients also include Brazil’s Office of the Attorney General (AGU), the Superior Electoral Court (TSE) and Prodam, the technology company of the City of São Paulo.',
            ],
            ['Test automation', 'I ran functional and regression tests and automated the platform’s critical scenarios.'],
            ['Faster diagnosis', 'I documented recurring errors, which made it easier for both teams to identify the cause of a problem.'],
          ],
          stack: 'AWS, SSH, SSL/TLS, Playwright, Selenium, Postman',
        },
      ],
    },
    projects: {
      title: 'Projects',
      photo: 'Screen photo:',
      freedomShot: 'Freedom AI homepage in Portuguese, over a photo of Praia da Marinha, in Portugal',
      shots: [
        'Your Home homepage, with the property search over a photo of the Hercílio Luz bridge',
        'Search results with filters and rental listings',
      ],
      items: [
        {
          name: 'Freedom AI',
          text: 'A personal planning assistant powered by artificial intelligence, for people who want to work remotely, travel or live abroad. It is my own project, in development, with private source code.',
          bullets: [
            'Java 21 and Spring Boot back end, organized by domain, with JWT authentication and data isolated per user.',
            'Automatic selection between AI models, with quota control and fallback to another model when one fails.',
            'An assistant that uses tools to run calculations, read finances and track goals, with streamed answers.',
            'More than 1,800 automated back-end tests, run by GitHub Actions.',
          ],
          stack: 'Java 21, Spring Boot, Spring Security, PostgreSQL, Flyway, Next.js, TypeScript, Docker',
          links: [],
        },
        {
          name: 'Your Home',
          text: 'A rental platform for Florianópolis, in production, with leases already closed through it. I am responsible for all of the software, from development to deployment.',
          bullets: [
            'Listing website with search by neighborhood, price and number of bedrooms.',
            'An internal CRM that tracks each inquiry from first contact to closed lease.',
            'Rent calculator based on FipeZap market data.',
            'Cloud infrastructure, deployment, transactional email and uptime monitoring.',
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
      technical: 'Technical',
      rows: [
        [
          'Back end',
          'Java, Spring Boot, Spring Security, Spring Data JPA, C#, .NET, Node.js, Python, REST APIs, webhooks and asynchronous queues',
        ],
        ['Front end', 'React, Next.js and TypeScript'],
        ['Databases', 'PostgreSQL, MySQL, SQL Server and Oracle SQL'],
        ['Automation and testing', 'JUnit, Playwright, Selenium, Postman, functional and regression testing'],
        [
          'Infrastructure',
          'Docker, AWS (EC2, S3, IAM), GitHub Actions, CI/CD, Git, server configuration through SSH and SSL/TLS certificates',
        ],
        ['Artificial intelligence', 'Language model integration through APIs, with tool use; Claude Code and Codex in development'],
      ],
      personal: 'Personal',
      traits: [
        [
          'Ownership',
          'I take work from start to finish. At Facility I built all of the bots, and at Your Home I am responsible for the whole product, from the database to production.',
        ],
        [
          'Business understanding',
          'I have worked with credit, payments, healthcare and real estate, and I learn the rules of the business before turning them into code.',
        ],
        [
          'Communication',
          'I started my career supporting government agencies and linking support to engineering, so I can explain a technical problem to people who do not program.',
        ],
        ['Attention to quality', 'My background in QA makes me think about failures, tests and exceptions from the beginning.'],
        ['Teamwork', 'I work with code reviews, shared standards and validation by other people before each release.'],
        ['Adaptability', 'In a year and a half I have worked in four roles, with different languages, teams and industries.'],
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
    nav: { about: 'Sobre', experience: 'Experiência', projects: 'Projetos', skills: 'Competências' },
    role: 'Desenvolvedor Java, com Spring Boot e experiência full stack',
    proof:
      'Automatizei propostas de crédito em mais de 15 bancos, reduzindo o tempo de cada uma de 10 a 15 minutos para cerca\u00a0de\u00a02. Hoje, desenvolvo o cadastro de fornecedores de um marketplace de saúde.',
    place: 'Florianópolis, Brasil (UTC-3)',
    about: {
      title: 'Sobre mim',
      text: [
        'Sou desenvolvedor Java, com experiência full stack, e trabalho com sistemas em que um erro afeta diretamente o negócio, como crédito, pagamentos, saúde e setor público.',
        'Comecei a carreira em qualidade de software, testando o que outras pessoas desenvolviam, e foi assim que aprendi a pensar no que pode dar errado antes de escrever a primeira linha de código. Quatro meses depois, passei para o desenvolvimento e, desde então, venho assumindo responsabilidades cada vez maiores: primeiro, integrações de pagamento; depois, a automação do trabalho realizado em mais de 15 bancos; e, hoje, o cadastro de fornecedores de um marketplace de saúde.',
        'Em projetos próprios, desenvolvi uma plataforma de aluguel, hoje em produção, e um assistente pessoal com inteligência artificial, em Java, ainda em desenvolvimento. Neles, cuido do software inteiro, do banco de dados à implantação, e por isso procuro entender o negócio tão bem quanto entendo o código. Além disso, estou concluindo a graduação em Sistemas de Informação na UNISUL.',
      ],
      path: 'Trajetória',
    },
    next: { experience: 'Ver experiência profissional', projects: 'Ver projetos', skills: 'Ver competências' },
    resume: 'Baixar currículo (PDF)',
    experience: {
      title: 'Experiência profissional',
      stack: 'Tecnologias',
      done: 'Principais entregas',
      jobs: [
        {
          role: 'Desenvolvedor Full Stack',
          company: 'Astro 7',
          when: 'Setembro de 2026 até o momento, remoto',
          about:
            'Desenvolvo a jornada de cadastro de fornecedores de um marketplace B2B de saúde, desde o convite enviado pelo comprador até o primeiro acesso do fornecedor à plataforma.',
          bullets: [
            [
              'Convite de fornecedores',
              'Desenvolvi em Java e Spring Boot o back-end que gera um link único por hash para cada fornecedor e informa a situação de cada convite.',
            ],
            [
              'Fornecedores que já têm conta',
              'Assumi esse fluxo por completo, da API à interface, para que o sistema reconheça o cadastro existente em vez de exigir um novo.',
            ],
            [
              'Gestão de fornecedores',
              'Desenvolvi em Next.js telas com seleção múltipla, filtros e contadores, que permitem ao comprador agir sobre vários fornecedores de uma só vez.',
            ],
            [
              'Entrega com qualidade',
              'Participo das revisões de código e valido cada mudança nos ambientes de QA e sandbox antes que ela chegue à produção.',
            ],
          ],
          stack: 'Java, Spring Boot, Next.js, React, TypeScript',
        },
        {
          role: 'Desenvolvedor de Software',
          company: 'Facility Consignado',
          when: 'Dezembro de 2025 a agosto de 2026',
          about:
            'A empresa comercializa crédito consignado por meio de diversos bancos parceiros, e a equipe precisava digitar os mesmos dados manualmente em um sistema diferente para cada banco. Fui o responsável por automatizar esse trabalho.',
          bullets: [
            [
              'De 10 a 15 minutos para cerca de 2',
              'Desenvolvi sozinho mais de 15 robôs, um para cada banco parceiro, com C#, Selenium e Playwright. Feita à mão, cada proposta levava de 10 a 15 minutos, dependendo do banco.',
            ],
            [
              'Processo automatizado de ponta a ponta',
              'Os robôs consultam a margem do cliente, digitam a proposta e, em alguns bancos, também baixam os relatórios.',
            ],
            [
              'Regras de negócio transformadas em código',
              'Cada banco tem telas, campos e exigências próprias. Mapeei essas diferenças e tratei cada uma delas nas automações.',
            ],
            ['Sistemas internos', 'Desenvolvi e mantive sistemas da empresa em C# e Java, com MySQL e apoio de Python.'],
          ],
          stack: 'C#, .NET, Java, Python, Selenium, Playwright, MySQL',
          demo: true,
        },
        {
          role: 'Desenvolvedor de Software',
          company: 'X.Digital Brasil',
          when: 'Outubro a dezembro de 2025',
          about:
            'Passei da área de qualidade para o time de desenvolvimento em quatro meses e comecei a construir a plataforma que antes eu testava.',
          bullets: [
            ['Pagamentos instantâneos', 'Integrei o Pix por meio do Efí Bank, incluindo os webhooks que confirmam cada pagamento.'],
            ['Certificados SSL sem trabalho manual', 'Trabalhei com filas assíncronas que provisionam os certificados automaticamente.'],
          ],
          stack: 'Node.js, React, TypeScript',
        },
        {
          role: 'Analista de QA e Suporte',
          company: 'X.Digital Brasil',
          when: 'Junho a outubro de 2025',
          about:
            'A empresa emite certificados digitais e atende órgãos públicos por meio de licitações. Fui responsável pelos testes da plataforma e atuei como ligação técnica entre os clientes, o suporte e a engenharia.',
          bullets: [
            [
              'Infraestrutura e órgãos públicos',
              'Configurei certificados digitais em servidores, com acesso por SSH e pela AWS, inclusive para órgãos públicos como a Presidência da República. Entre os clientes da empresa também estão a Advocacia-Geral da União (AGU), o Tribunal Superior Eleitoral (TSE) e a Prodam, empresa de tecnologia da Prefeitura de São Paulo.',
            ],
            ['Automação de testes', 'Executei testes funcionais e regressivos e automatizei os cenários críticos da plataforma.'],
            [
              'Diagnóstico mais simples',
              'Documentei os erros recorrentes, o que facilitou para os dois times identificar a causa de cada problema.',
            ],
          ],
          stack: 'AWS, SSH, SSL/TLS, Playwright, Selenium, Postman',
        },
      ],
    },
    projects: {
      title: 'Projetos',
      photo: 'Foto da tela:',
      freedomShot: 'Página inicial do Freedom AI, sobre uma foto da Praia da Marinha, em Portugal',
      shots: [
        'Página inicial da Your Home, com a busca de imóveis sobre uma foto da Ponte Hercílio Luz',
        'Resultados da busca, com filtros e imóveis para alugar',
      ],
      items: [
        {
          name: 'Freedom AI',
          text: 'Assistente de planejamento pessoal com inteligência artificial, para quem quer trabalhar remotamente, viajar ou morar fora. É um projeto próprio, em desenvolvimento, com código privado.',
          bullets: [
            'Back-end em Java 21 e Spring Boot, organizado por domínio, com autenticação JWT e dados isolados por usuário.',
            'Seleção automática entre modelos de IA, com controle de cotas e troca de modelo quando um deles falha.',
            'Assistente que usa ferramentas para fazer cálculos, consultar finanças e acompanhar objetivos, com resposta em tempo real.',
            'Mais de 1.800 testes automatizados no back-end, executados pelo GitHub Actions.',
          ],
          stack: 'Java 21, Spring Boot, Spring Security, PostgreSQL, Flyway, Next.js, TypeScript, Docker',
          links: [],
        },
        {
          name: 'Your Home',
          text: 'Plataforma de aluguel de imóveis em Florianópolis, em produção e com contratos já fechados. Sou responsável por todo o software, do desenvolvimento à implantação.',
          bullets: [
            'Site de imóveis com busca por bairro, valor e número de quartos.',
            'CRM interno, que cobre o processo do primeiro contato até o aluguel fechado.',
            'Calculadora de aluguel com dados de mercado da FipeZap.',
            'Infraestrutura em nuvem, deploy, e-mail transacional e monitoramento de disponibilidade.',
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
      title: 'Competências',
      technical: 'Técnicas',
      rows: [
        [
          'Back-end',
          'Java, Spring Boot, Spring Security, Spring Data JPA, C#, .NET, Node.js, Python, APIs REST, webhooks e filas assíncronas',
        ],
        ['Front-end', 'React, Next.js e TypeScript'],
        ['Bancos de dados', 'PostgreSQL, MySQL, SQL Server e Oracle SQL'],
        ['Automação e testes', 'JUnit, Playwright, Selenium, Postman, testes funcionais e regressivos'],
        [
          'Infraestrutura',
          'Docker, AWS (EC2, S3, IAM), GitHub Actions, CI/CD, Git, configuração de servidores por SSH e certificados SSL/TLS',
        ],
        [
          'Inteligência artificial',
          'Integração de modelos de linguagem por API, com uso de ferramentas; Claude Code e Codex no desenvolvimento',
        ],
      ],
      personal: 'Comportamentais',
      traits: [
        [
          'Responsabilidade',
          'Conduzo o trabalho do início ao fim. Na Facility, desenvolvi todos os robôs e, na Your Home, respondo pelo produto inteiro, do banco de dados à produção.',
        ],
        [
          'Visão de negócio',
          'Já trabalhei com crédito, pagamentos, saúde e imóveis, e procuro entender as regras do negócio antes de transformá-las em código.',
        ],
        [
          'Comunicação',
          'Comecei a carreira atendendo órgãos públicos e fazendo a ligação entre o suporte e a engenharia; por isso, consigo explicar um problema técnico para quem não programa.',
        ],
        ['Atenção à qualidade', 'A experiência em QA me faz pensar em falhas, testes e exceções desde o início do desenvolvimento.'],
        [
          'Trabalho em equipe',
          'Trabalho com revisão de código, padrões compartilhados e validação por outras pessoas antes de cada entrega.',
        ],
        ['Adaptação', 'Em um ano e meio, atuei em quatro funções, com linguagens, times e setores diferentes.'],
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
