// @ts-check
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeAlerts from './src/plugins/rehype-alerts.mjs';
import rehypeMdLinks from './src/plugins/rehype-md-links.mjs';

export default defineConfig({
	site: process.env.SITE_URL || 'http://localhost:4321',
	output: 'static',
	trailingSlash: 'ignore',
	// Astro's own folder, /_astro, is kept by browsers for a year on EdgeOne, even a 404 from the
	// minute in which a release is still being copied. edgeone.json has this one checked on each visit.
	build: { assets: 'assets' },
	integrations: [
		react(),
		sitemap({
			i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-CN' } },
			// The root only sends visitors to their locale, and a moved page to its new address; neither is a page.
			filter: (page) => !/^\/$|\/pine\/connect-models\/octavo\/$/.test(new URL(page).pathname),
		}),
	],
	markdown: {
		rehypePlugins: [rehypeAlerts, rehypeMdLinks],
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false,
		},
	},
	vite: {
		plugins: [tailwindcss()],
		optimizeDeps: { include: ['react-dom/client'] },
		// The `/*!` notices of the libraries stay in the scripts, as their licenses ask.
		build: { rolldownOptions: { output: { comments: { legal: true } } } },
	},
});
