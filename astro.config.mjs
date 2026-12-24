// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://lkzmini.github.io',
	trailingSlash: 'always',
	integrations: [
		sitemap({
			i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
		}),
	],
});
