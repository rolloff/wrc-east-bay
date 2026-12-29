import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://wrceastbay.org',
  // Builds faq.html rather than faq/index.html, so /faq keeps working without a redirect.
  build: { format: 'file' },
});
