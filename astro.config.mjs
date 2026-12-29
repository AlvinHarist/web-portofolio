import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alvinharist.vercel.app',
  i18n: { defaultLocale: 'en', locales: ['en', 'id', 'zh', 'ja'] },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', id: 'id', zh: 'zh-Hans', ja: 'ja' } },
    }),
  ],
});
