import type { Localized } from '../i18n';
import type { Stage } from './projects';

/**
 * A product João built and runs in production. The repository is private,
 * so everything here comes from João and from the live site.
 */
export const product = {
  name: 'Your Home',
  url: 'https://yourhomedigital.com.br',
  kind: { en: 'Rental platform', pt: 'Plataforma de aluguel' },
  tagline: {
    en: 'A rental site for Florianópolis. I write the software and my partner handles sales. We have already closed rentals through it.',
    pt: 'Um site de aluguel para Florianópolis. Eu escrevo o software e meu sócio cuida das vendas. Já fechamos aluguéis por ele.',
  },
  facts: [
    { label: { en: 'Status', pt: 'Status' }, value: { en: 'Live', pt: 'No ar' } },
    { label: { en: 'Outcome', pt: 'Resultado' }, value: { en: 'Rentals closed', pt: 'Aluguéis fechados' } },
    { label: { en: 'Stack', pt: 'Stack' }, value: { en: 'ASP.NET Core · React 19 · PostgreSQL', pt: 'ASP.NET Core · React 19 · PostgreSQL' } },
  ],
  built: [
    {
      en: 'Mobile-first listing site: photo carousel, neighborhood-first cards, furnished and pet-friendly badges, condo fees and a sticky call to action.',
      pt: 'Site de imóveis pensado para celular: carrossel de fotos, cards com o bairro em destaque, selos de mobiliado e aceita pets, condomínio e botão de contato fixo.',
    },
    {
      en: 'Internal CRM the business runs on, from first lead to closed rental.',
      pt: 'CRM interno em que o negócio roda, do primeiro lead ao aluguel fechado.',
    },
    {
      en: 'Rent calculator based on FipeZap market data.',
      pt: 'Calculadora de aluguel com dados de mercado da FipeZap.',
    },
    {
      en: 'Searchable neighborhood selector and multi-photo uploads with automatic watermarking.',
      pt: 'Seletor de bairros com busca e upload de várias fotos com marca d’água automática.',
    },
  ] satisfies Localized<string>[],
  flow: [
    {
      label: { en: 'Client', pt: 'Cliente' },
      tech: 'Browser',
      note: { en: 'Listing site and internal CRM', pt: 'Site de imóveis e CRM interno' },
      kind: 'external',
    },
    {
      label: { en: 'Front end', pt: 'Front end' },
      tech: 'React 19 · Vite · Tailwind',
      note: { en: 'Hosted on Vercel, custom domain', pt: 'Hospedado na Vercel, domínio próprio' },
    },
    {
      label: { en: 'API', pt: 'API' },
      tech: 'ASP.NET Core · Docker',
      note: { en: 'Hosted on Render, CORS locked to exact origins', pt: 'Hospedada no Render, CORS restrito às origens exatas' },
    },
    {
      label: { en: 'Data', pt: 'Dados' },
      tech: 'PostgreSQL · Neon',
      note: { en: 'São Paulo region', pt: 'Região São Paulo' },
    },
    {
      label: { en: 'Media & email', pt: 'Mídia e e-mail' },
      tech: 'Cloudinary · Brevo',
      note: { en: 'Watermarked uploads, authenticated transactional email', pt: 'Uploads com marca d’água, e-mail transacional autenticado' },
    },
    {
      label: { en: 'Monitoring', pt: 'Monitoramento' },
      tech: 'UptimeRobot',
      note: { en: 'Calls the health-check endpoint', pt: 'Chama o endpoint de health check' },
      kind: 'output',
    },
  ] satisfies Stage[],
};
