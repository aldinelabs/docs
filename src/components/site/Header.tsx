import { cn } from 'cn';
import { LanguagesIcon, SearchIcon } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { BubbleMenu, type BubbleMenuItem } from '@/components/react-bits/BubbleMenu';
import GradualBlur from '@/components/react-bits/GradualBlur';
import { Button } from '@/components/ui/button';
import { Kbd } from '@/components/ui/kbd';
import { ACCOUNT_URL, MAIN_URL, OCTAVO_SITE_URL } from '@/consts';
import { languageName, localize, locales, t, type Locale } from '@/i18n';
import { container } from '@/lib/ui';
import { Logo } from './Logo';

const SearchDialog = lazy(() => import('./SearchDialog'));

interface Props {
	locale: Locale;
	/** The page in the other languages, where it exists. */
	alternates: Partial<Record<Locale, string>>;
}

/** A language picked by hand is remembered for later visits (see BaseHead). */
function rememberLocale(locale: Locale) {
	try {
		localStorage.setItem('locale', locale);
	} catch {
		// The browser's languages decide next time.
	}
}

/** The main site's header; its links lead there, but for the documentation. */
export function Header({ locale, alternates }: Props) {
	const text = t(locale);
	const main = (path: string) => MAIN_URL + localize(path, locale);
	const links = [
		{ href: main('/pine/'), label: 'Pine', active: false },
		{ href: OCTAVO_SITE_URL + localize('/octavo/', locale), label: 'Octavo', active: false },
		{ href: main('/trutina/'), label: 'Trutina', active: false },
		{ href: main('/journal/'), label: text.journal, active: false },
		{ href: localize('/', locale), label: text.docs, active: true },
	];
	// Switch to the other language: this page's translation, or that language's home page.
	const others = locales.filter((l) => l !== locale).map((l) => ({ locale: l, label: languageName[l], href: alternates[l] ?? localize('/', l) }));
	const [searching, setSearching] = useState(false);
	const [searched, setSearched] = useState(false);
	const [shortcut, setShortcut] = useState('⌘K');

	/** What a phone's menu holds: the links that the header has no room for. */
	const menu: BubbleMenuItem[] = [
		...links.map(({ href, label, active }) => ({ key: href, href, 'aria-current': active ? ('page' as const) : undefined, children: label })),
		...others.map((other) => ({
			key: other.locale,
			href: other.href,
			hrefLang: other.locale,
			lang: other.locale,
			onClick: () => rememberLocale(other.locale),
			children: (
				<>
					<LanguagesIcon className="size-5" aria-hidden="true" />
					{other.label}
				</>
			),
		})),
		{ key: 'account', href: `${ACCOUNT_URL}/account`, children: text.account },
	];

	function search(open: boolean) {
		setSearching(open);
		if (open) setSearched(true);
	}

	useEffect(() => {
		if (!/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut('Ctrl K');
		const onKeyDown = (event: KeyboardEvent) => {
			if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
			event.preventDefault();
			setSearched(true);
			setSearching((open) => !open);
		};
		// A page's own search buttons.
		const onClick = (event: MouseEvent) => {
			if ((event.target as Element).closest('[data-search]')) search(true);
		};
		document.addEventListener('keydown', onKeyDown);
		document.addEventListener('click', onClick);
		return () => {
			document.removeEventListener('keydown', onKeyDown);
			document.removeEventListener('click', onClick);
		};
	}, []);

	return (
		<div className={cn(container, 'flex h-16 items-center gap-6')}>
			{/* As on the main site: React Bits' Soft preset, the component's defaults and a 60% tint of the page's color. */}
			<GradualBlur
				target="page"
				position="top"
				height="var(--header-blur)"
				tint="color-mix(in srgb, var(--background) 60%, transparent)"
				autoHide
				zIndex={-1}
			/>
			<a href={main('/')} aria-label={text.home} className="-ml-1 flex rounded-lg p-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/30">
				<Logo className="h-7" />
			</a>

			<nav aria-label="Main" className="hidden flex-1 items-center gap-0.5 md:flex">
				{links.map(({ href, label, active }) => (
					<Button key={href} variant="ghost" asChild className={active ? undefined : 'text-foreground/65'}>
						<a href={href} aria-current={active ? 'true' : undefined}>
							{label}
						</a>
					</Button>
				))}
			</nav>

			<div className="ml-auto flex items-center gap-1">
				<Button variant="secondary" onClick={() => search(true)} className="mr-1 w-52 justify-start pr-1.5 font-normal text-muted-foreground max-lg:hidden">
					<SearchIcon aria-hidden="true" />
					{text.search}
					<Kbd className="ml-auto bg-background dark:bg-input/50">{shortcut}</Kbd>
				</Button>
				<Button variant="ghost" size="icon" aria-label={text.search} title={text.search} onClick={() => search(true)} className="lg:hidden">
					<SearchIcon aria-hidden="true" />
				</Button>
				{others.map((other) => (
					<Button key={other.locale} variant="ghost" asChild className="max-md:hidden">
						<a href={other.href} hrefLang={other.locale} lang={other.locale} aria-label={`${text.language}: ${other.label}`} onClick={() => rememberLocale(other.locale)}>
							<LanguagesIcon className="size-3.5" aria-hidden="true" />
							{other.label}
						</a>
					</Button>
				))}
				<Button variant="outline" asChild className="ml-1 max-md:hidden">
					<a href={`${ACCOUNT_URL}/account`}>{text.account}</a>
				</Button>

				<BubbleMenu label={text.menu} items={menu} className="md:hidden" />
			</div>
			{searched && (
				<Suspense>
					<SearchDialog locale={locale} open={searching} onOpenChange={search} />
				</Suspense>
			)}
		</div>
	);
}
