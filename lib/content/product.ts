import type { Localized } from '../i18n';
import type { Stage } from './projects';

/**
 * A product João built and runs in production. The repository is private,
 * so everything here comes from João and from the live site.
 */
export const product = {
  name: 'Your Home',
  url: 'https://yourhomedigital.com.br',
  kind: { en: 'Rental platform · Florianópolis', pt: 'Plataforma de aluguel · Florianópolis' },
  tagline: {
    en: 'A rental intermediation platform for the Florianópolis market that I designed, built, deployed and run with a business partner. It is live and has already closed real rental deals.',
    pt: 'Plataforma de intermediação de aluguel para o mercado de Florianópolis que projetei, construí, publiquei e mantenho com um sócio. Está no ar e já fechou aluguéis de verdade.',
  },
  facts: [
    { label: { en: 'Status', pt: 'Status' }, value: { en: 'Live in production', pt: 'No ar, em produção' } },
    { label: { en: 'Outcome', pt: 'Resultado' }, value: { en: 'Real rental deals closed', pt: 'Aluguéis reais fechados' } },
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
      en: 'Rent calculator using real market data (FipeZap), so owners price correctly.',
      pt: 'Calculadora de aluguel com dados reais de mercado (FipeZap), para o proprietário acertar o preço.',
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
      note: { en: 'Health-check endpoint', pt: 'Endpoint de health check' },
      kind: 'output',
    },
  ] satisfies Stage[],
};
