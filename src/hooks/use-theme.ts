import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'system' | 'dark';

declare global {
	interface Window {
		/** Defined in BaseHead.astro, which also applies the theme before the first paint. */
		__setTheme(theme: Theme): void;
	}
}

function subscribe(onChange: () => void) {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, { attributeFilter: ['class', 'data-theme'] });
	return () => observer.disconnect();
}

/** The visitor's choice, unknown until the page is hydrated. */
export function useTheme() {
	const theme = useSyncExternalStore(
		subscribe,
		() => (document.documentElement.dataset.theme ?? 'system') as Theme,
		() => undefined,
	);
	return [theme, (next: Theme) => window.__setTheme(next)] as const;
}

/** Whether the page is dark now, whatever decided it. Unknown until the page is hydrated. */
export function useDark() {
	return useSyncExternalStore(
		subscribe,
		() => document.documentElement.classList.contains('dark'),
		() => undefined,
	);
}
