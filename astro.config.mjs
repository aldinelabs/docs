// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeAlerts from './src/plugins/rehype-alerts.mjs';
import rehypeMdLinks from './src/plugins/rehype-md-links.mjs';

/** The pages behind a flag (`flag:` in their front matter). They are built, but search engines are not told of them. */
const behindFlags = [
	['en', 'en'],
	['zh-CN', 'zh'],
].flatMap(([dir, locale]) => {
	const folder = new URL(`./pine/${dir}/`, import.meta.url);
	return readdirSync(folder, { recursive: true })
		.map(String)
		.filter((file) => file.endsWith('.md') && /^flag:/m.test(readFileSync(new URL(file, folder), 'utf8')))
		.map((file) => `/${locale}/pine/${file.replace(/(\/index)?\.md$/, '')}/`);
});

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
			filter: (page) => {
				const { pathname } = new URL(page);
				return !/^\/$|\/pine\/connect-models\/octavo\/$/.test(pathname) && !behindFlags.includes(pathname);
			},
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
