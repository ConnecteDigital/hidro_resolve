import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://desentupidorahidroresolve.com.br',
  trailingSlash: 'always',
  // Páginas de campanha (Google Ads) ficam fora do sitemap: são noindex
  integrations: [sitemap({ filter: (page) => !page.includes('/desentupidora-baixada-santista/') })],
});
