/** Locales and UI strings. Every locale is served under its own prefix (`/en/...`, `/zh/...`). */
export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const languageTag: Record<Locale, string> = { en: 'en', zh: 'zh-CN' };
/** Name of each locale in its own language, for the language switch. */
export const languageName: Record<Locale, string> = { en: 'English', zh: '中文' };

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export function localeFromUrl(url: URL): Locale {
	const first = url.pathname.split('/')[1];
	return isLocale(first) ? first : defaultLocale;
}

/** Prefix a root-relative path with the locale, e.g. `/pine/` -> `/zh/pine/`. */
export function localize(path: string, locale: Locale): string {
	return `/${locale}${path}`;
}

/** The same path with the locale prefix removed. */
export function unlocalize(path: string): string {
	const [, first, ...rest] = path.split('/');
	return isLocale(first) ? `/${rest.join('/')}` : path;
}

const strings = {
	en: {
		siteTitle: 'Aldine Docs',
		siteDescription: 'User documentation for Aldine Labs software.',
		documentation: 'Documentation',
		docs: 'Docs',
		journal: 'Journal',
		products: 'Products',
		productDocs: (name: string) => `${name} documentation`,
		company: 'Company',
		aldine: 'Aldine',
		github: 'GitHub',
		sitemap: 'Sitemap',
		contact: 'Contact',
		account: 'Account',
		menu: 'Menu',
		home: 'Aldine home',
		skip: 'Skip to content',
		contents: 'Contents',
		onThisPage: 'On this page',
		previous: 'Previous',
		next: 'Next',
		pagination: 'Previous and next page',
		startHere: 'Start here',
		viewAll: 'View all',
		edit: 'Edit this page on GitHub',
		notFound: 'Page not found',
		notFoundHint: 'This page does not exist, or it has moved.',
		backHome: 'Back to the documentation',
		unavailable: 'This page is not available',
		unavailableHint: 'What it describes is not open at the moment.',
		search: 'Search the docs',
		searchPlaceholder: 'Search the docs…',
		searchShortcut: 'Search (⌘K)',
		searching: 'Loading…',
		searchFailed: 'Search did not load. Check your connection and try again.',
		noMatches: 'No matching pages',
		navigate: 'Navigate',
		open: 'Open',
		close: 'Close',
		theme: 'Theme',
		light: 'Light',
		system: 'System',
		dark: 'Dark',
		themeLabel: (name: string) => `${name} theme`,
		language: 'Language',
		copy: 'Copy code',
		copied: 'Copied',
	},
	zh: {
		siteTitle: 'Aldine 文档',
		siteDescription: 'Aldine Labs 软件的用户文档。',
		documentation: '文档',
		docs: '文档',
		journal: '文章',
		products: '产品',
		productDocs: (name: string) => `${name} 文档`,
		company: '公司',
		aldine: 'Aldine',
		github: 'GitHub',
		sitemap: '站点地图',
		contact: '联系方式',
		account: '账户中心',
		menu: '菜单',
		home: 'Aldine 首页',
		skip: '跳到正文',
		contents: '目录',
		onThisPage: '本页内容',
		previous: '上一篇',
		next: '下一篇',
		pagination: '上一篇和下一篇',
		startHere: '从这里开始',
		viewAll: '查看全部',
		edit: '在 GitHub 上编辑此页',
		notFound: '页面不存在',
		notFoundHint: '这个页面不存在，或者已经移动。',
		backHome: '回到文档首页',
		unavailable: '此页面暂不可用',
		unavailableHint: '它介绍的功能目前没有开放。',
		search: '搜索文档',
		searchPlaceholder: '搜索文档…',
		searchShortcut: '搜索（⌘K）',
		searching: '正在载入…',
		searchFailed: '搜索没有载入。请检查网络，然后重试。',
		noMatches: '没有匹配的页面',
		navigate: '选择',
		open: '打开',
		close: '关闭',
		theme: '主题',
		light: '浅色',
		system: '跟随系统',
		dark: '深色',
		themeLabel: (name: string) => `${name}主题`,
		language: '语言',
		copy: '复制代码',
		copied: '已复制',
	},
};

export type Strings = (typeof strings)['en'];

export function t(locale: Locale): Strings {
	return strings[locale];
}
