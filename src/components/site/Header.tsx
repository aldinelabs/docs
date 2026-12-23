import { cn } from 'cn';
import { LanguagesIcon, SearchIcon } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Kbd } from '@/components/ui/kbd';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ACCOUNT_URL, MAIN_URL } from '@/consts';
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

const line = 'block h-0.5 w-4.5 rounded-full bg-current';
const menuLink = 'flex min-h-12 items-center gap-2 rounded-2xl px-3 text-xl font-medium tracking-[-0.01em] outline-none focus-visible:ring-3 focus-visible:ring-ring/30 active:bg-muted aria-[current=page]:bg-muted';

/** The main site's header; its links lead there, but for the documentation. */
export function Header({ locale, alternates }: Props) {
	const text = t(locale);
	const main = (path: string) => MAIN_URL + localize(path, locale);
	const links = [
		{ href: main('/trutina/'), label: 'Trutina', active: false },
		{ href: main('/pine/'), label: 'Pine', active: false },
		{ href: main('/octavo/'), label: 'Octavo', active: false },
		{ href: main('/journal/'), label: text.journal, active: false },
		{ href: localize('/', locale), label: text.docs, active: true },
	];
	// Switch to the other language: this page's translation, or that language's home page.
	const others = locales.filter((l) => l !== locale).map((l) => ({ locale: l, label: languageName[l], href: alternates[l] ?? localize('/', l) }));
	const [searching, setSearching] = useState(false);
	const [searched, setSearched] = useState(false);
	const [shortcut, setShortcut] = useState('⌘K');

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
				<Button asChild className="ml-1 max-md:hidden">
					<a href={`${ACCOUNT_URL}/account`}>{text.signIn}</a>
				</Button>

				<Sheet>
					<SheetTrigger
						aria-label={text.menu}
						className="flex size-9 flex-col items-center justify-center gap-1.5 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/30 md:hidden"
					>
						<span className={line} />
						<span className={line} />
					</SheetTrigger>
					<SheetContent closeLabel={text.close} className="overflow-y-auto">
						<SheetHeader className="pb-2">
							<SheetTitle>{text.menu}</SheetTitle>
							<SheetDescription className="sr-only">{text.siteTitle}</SheetDescription>
						</SheetHeader>
						<nav aria-label={text.menu} className="flex flex-1 flex-col gap-1 px-3 pb-6">
							{links.map(({ href, label, active }) => (
								<a key={href} href={href} aria-current={active ? 'page' : undefined} className={menuLink}>
									{label}
								</a>
							))}
							{others.map((other) => (
								<a key={other.locale} href={other.href} hrefLang={other.locale} lang={other.locale} onClick={() => rememberLocale(other.locale)} className={menuLink}>
									<LanguagesIcon className="size-5" aria-hidden="true" />
									{other.label}
								</a>
							))}
							<Button size="lg" asChild className="mt-auto">
								<a href={`${ACCOUNT_URL}/account`}>{text.signIn}</a>
							</Button>
						</nav>
					</SheetContent>
				</Sheet>
			</div>
			{searched && (
				<Suspense>
					<SearchDialog locale={locale} open={searching} onOpenChange={search} />
				</Suspense>
			)}
		</div>
	);
}
