import type { ReactNode } from 'react';
import type { Localized } from '../i18n';
import { site } from '../site';

const A = ({ href, children }: { href: string; children: ReactNode }) => <a href={href}>{children}</a>;
const mail = <A href={`mailto:${site.email}`}>{site.email}</A>;
const gh = (repo: string) => `${site.github}/${repo}`;

type Job = { name: string; when: string; text: ReactNode[]; race?: boolean };
type Home = {
  intro: ReactNode[];
  work: { title: string; jobs: Job[] };
  yourHome: { title: string; text: ReactNode[] };
  code: { title: string; items: { slug: string; year: string; name: string; text: ReactNode; more?: string; source: string; repo: string }[] };
  colophon: string;
  contact: { title: string; text: (cv: string | null) => ReactNode };
};

/** Homepage copy. Facts come from João; nothing here should be rounded up. */
export const home: Localized<Home> = {
  en: {
    intro: [
      'I’m a full stack developer in Florianópolis, in the south of Brazil. I work mostly with Java and Spring Boot, and with React and Next.js when the work is on the screen side.',
      'My first job in software was testing it. I did QA and support for about four months before I moved to the development team.',
    ],
    work: {
      title: 'Work',
      jobs: [
        {
          name: 'Astro 7',
          when: 'Since September 2026',
          text: [
            'Supplier onboarding for a B2B healthcare marketplace. A buyer invites a supplier, and the supplier gets a link to finish signing up. I spend most of my time on that flow and the screens around it, in Java and Next.js.',
            'One case I took on both sides, API and interface, was the invited person who already has an account.',
          ],
        },
        {
          name: 'Facility Consignado',
          race: true,
          when: 'December 2025 to August 2026',
          text: [
            'A payroll loan company. Every partner bank had its own system, with its own screens and rules, and the work was done by hand in each one. I wrote the bots that took it over: more than 15, one per bank, in C# with Selenium and Playwright.',
            'They checked how much a customer could still borrow and typed in the loan applications. Some downloaded reports too. A run took about two minutes.',
          ],
        },
        {
          name: 'X.Digital Brasil',
          when: 'June to December 2025',
          text: ['Started in QA and support. As a developer I worked on Pix payments and webhooks, in Node.js, React and TypeScript.'],
        },
      ],
    },
    yourHome: {
      title: 'Your Home',
      text: [
        <>
          <A href="https://yourhomedigital.com.br">yourhomedigital.com.br</A> is a rental site for Florianópolis that I run with a
          business partner. He sells, I write the software. We have closed rentals through it.
        </>,
        'Besides the site there is a CRM that takes a lead through to a closed rental, and a rent calculator that uses FipeZap data. The back end is ASP.NET Core with PostgreSQL and the front is React.',
        <>
          I also do the hosting, and I learned some of it the hard way. My uptime monitor checks with <code>HEAD</code>, and I had
          only mapped the health route for <code>GET</code>.
        </>,
      ],
    },
    code: {
      title: 'Code',
      items: [
        {
          slug: 'bankradar',
          name: 'BankRadar',
          year: '2026',
          text: 'Reads credit rates from the Central Bank of Brazil and emails me when one drops below 2% a month. C#, Playwright and MySQL. The rate parser has tests; the scraper doesn’t.',
          more: 'How it works',
          source: 'Source',
          repo: gh('BankRadar'),
        },
        {
          slug: 'thoughts-manager',
          name: 'Thoughts Manager',
          year: '2025',
          text: 'An old study project in Node.js. I went back to it to fix a bug that let one user edit another user’s notes, and wrote tests so it stays fixed.',
          more: 'How it works',
          source: 'Source',
          repo: gh('toughts'),
        },
        {
          slug: 'surfhouseweb',
          name: 'SurfHouseWeb',
          year: '2026',
          text: 'A landing page that plays 193 frames on a canvas as you scroll. An experiment, and heavy on phones.',
          more: 'How it works',
          source: 'Source',
          repo: gh('SurfHouseWeb'),
        },
      ],
    },
    colophon: 'The bridge is the Hercílio Luz. The colours of this page follow the hour in Florianópolis.',
    contact: {
      title: 'Contact',
      text: (cv) => (
        <>
          Write to {mail}. I’m also on <A href={site.linkedin}>LinkedIn</A> and <A href={site.github}>GitHub</A>
          {cv && (
            <>
              , and here is my <A href={cv}>resume in PDF</A>
            </>
          )}
          . I’m finishing a degree in Information Systems at UNISUL in December 2027.
        </>
      ),
    },
  },
  pt: {
    intro: [
      'Sou desenvolvedor full stack em Florianópolis. Trabalho mais com Java e Spring Boot, e com React e Next.js quando a tarefa é de tela.',
      'Meu primeiro trabalho com software foi testando. Fiquei uns quatro meses em QA e suporte antes de ir para o time de desenvolvimento.',
    ],
    work: {
      title: 'Trabalho',
      jobs: [
        {
          name: 'Astro 7',
          when: 'Desde setembro de 2026',
          text: [
            'Onboarding de fornecedores de um marketplace B2B de saúde. O comprador convida um fornecedor, e o fornecedor recebe um link para terminar o cadastro. Passo a maior parte do tempo nesse fluxo e nas telas em volta dele, em Java e Next.js.',
            'Um caso que peguei dos dois lados, API e tela, foi o de quem é convidado mas já tem conta.',
          ],
        },
        {
          name: 'Facility Consignado',
          race: true,
          when: 'Dezembro de 2025 a agosto de 2026',
          text: [
            'Empresa de crédito consignado. Cada banco parceiro tinha o seu sistema, com telas e regras próprias, e o trabalho era feito à mão em cada um. Escrevi os robôs que assumiram isso: mais de 15, um por banco, em C# com Selenium e Playwright.',
            'Eles consultavam a margem do cliente e digitavam as propostas. Alguns também baixavam relatórios. Uma execução levava uns dois minutos.',
          ],
        },
        {
          name: 'X.Digital Brasil',
          when: 'Junho a dezembro de 2025',
          text: ['Comecei em QA e suporte. Como desenvolvedor, trabalhei com pagamentos Pix e webhooks, em Node.js, React e TypeScript.'],
        },
      ],
    },
    yourHome: {
      title: 'Your Home',
      text: [
        <>
          <A href="https://yourhomedigital.com.br">yourhomedigital.com.br</A> é um site de aluguel em Florianópolis que toco com um sócio.
          Ele vende, eu escrevo o software. Já fechamos aluguéis por ele.
        </>,
        'Além do site tem um CRM, que acompanha do primeiro contato ao aluguel fechado, e uma calculadora de aluguel com dados da FipeZap. O back end é ASP.NET Core com PostgreSQL e o front é React.',
        <>
          A hospedagem também é comigo, e parte disso aprendi errando. O monitor do site checa com <code>HEAD</code>, e eu
          só tinha mapeado a rota de saúde para <code>GET</code>.
        </>,
      ],
    },
    code: {
      title: 'Código',
      items: [
        {
          slug: 'bankradar',
          name: 'BankRadar',
          year: '2026',
          text: 'Lê as taxas de crédito do Banco Central e me manda um e-mail quando alguma fica abaixo de 2% ao mês. C#, Playwright e MySQL. A leitura das taxas tem testes; a coleta, não.',
          more: 'Como funciona',
          source: 'Código',
          repo: gh('BankRadar'),
        },
        {
          slug: 'thoughts-manager',
          name: 'Thoughts Manager',
          year: '2025',
          text: 'Projeto antigo de estudo em Node.js. Voltei nele para corrigir um erro que deixava um usuário editar a anotação de outro, e escrevi testes para não acontecer de novo.',
          more: 'Como funciona',
          source: 'Código',
          repo: gh('toughts'),
        },
        {
          slug: 'surfhouseweb',
          name: 'SurfHouseWeb',
          year: '2026',
          text: 'Landing page que passa 193 quadros em um canvas conforme você rola. É um experimento, e pesa no celular.',
          more: 'Como funciona',
          source: 'Código',
          repo: gh('SurfHouseWeb'),
        },
      ],
    },
    colophon: 'A ponte é a Hercílio Luz. As cores da página acompanham a hora em Florianópolis.',
    contact: {
      title: 'Contato',
      text: (cv) => (
        <>
          Me escreve em {mail}. Também estou no <A href={site.linkedin}>LinkedIn</A> e no <A href={site.github}>GitHub</A>
          {cv && (
            <>
              , e meu currículo está <A href={cv}>aqui em PDF</A>
            </>
          )}
          . Termino Sistemas de Informação na UNISUL em dezembro de 2027.
        </>
      ),
    },
  },
};
