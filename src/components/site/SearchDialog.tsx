import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Command, CommandDialog, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Kbd } from '@/components/ui/kbd';
import { localize, t, type Locale } from '@/i18n';
import { excerpt, find, wordsOf, type SearchEntry } from '@/lib/search';

interface Props {
	locale: Locale;
	open: boolean;
	onOpenChange(open: boolean): void;
}

/** The text with the searched words marked. */
function Marked({ text, words }: { text: string; words: string[] }) {
	if (words.length === 0) return text;
	const pattern = new RegExp(`(${words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
	return text.split(pattern).map((part, index) =>
		index % 2 ? (
			<mark key={index} className="bg-transparent font-medium text-foreground underline decoration-foreground/40 underline-offset-3">
				{part}
			</mark>
		) : (
			part
		),
	);
}

export default function SearchDialog({ locale, open, onOpenChange }: Props) {
	const text = t(locale);
	const [entries, setEntries] = useState<SearchEntry[]>();
	const [failed, setFailed] = useState(false);
	const [query, setQuery] = useState('');
	const wanted = useDeferredValue(query);

	// The index is loaded with the first search, and again if that failed.
	useEffect(() => {
		if (!open || entries) return;
		let current = true;
		setFailed(false);
		fetch(localize('/search.json', locale))
			.then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
			.then((loaded: SearchEntry[]) => current && setEntries(loaded))
			.catch(() => current && setFailed(true));
		return () => {
			current = false;
		};
	}, [open, entries, locale]);

	const words = wordsOf(wanted);
	// Read again whenever the dialog opens: the answer about a flag may have come meanwhile (components/Flags.astro).
	const matches = useMemo(() => {
		const isOn = (flag: string) => document.documentElement.getAttribute(`data-${flag}`) === 'open';
		return find(
			(entries ?? []).filter(({ flag }) => !flag || isOn(flag)),
			wanted,
		);
	}, [entries, wanted, open]);

	// The first result is chosen whenever the results change, so that Enter opens it.
	const [chosen, setChosen] = useState('');
	const list = useRef<HTMLDivElement>(null);
	useEffect(() => {
		setChosen(matches[0]?.url ?? '');
		list.current?.scrollTo({ top: 0 });
	}, [matches]);

	function change(next: boolean) {
		setQuery('');
		onOpenChange(next);
	}

	function go(url: string) {
		change(false);
		location.assign(url);
	}

	return (
		<CommandDialog
			open={open}
			onOpenChange={change}
			title={text.search}
			description={text.searchPlaceholder}
			// Focus would go back to the search button and scroll away from a section on this page.
			onCloseAutoFocus={(event) => event.preventDefault()}
			className="top-[12vh] sm:max-w-xl"
		>
			<Command shouldFilter={false} value={chosen} onValueChange={setChosen}>
				<CommandInput value={query} onValueChange={setQuery} placeholder={text.searchPlaceholder} />
				<CommandList ref={list} className="max-h-[min(26rem,60vh)]">
					{matches.length === 0 && (
						<p role="status" className="px-3 py-8 text-center text-sm text-muted-foreground">
							{entries ? text.noMatches : failed ? text.searchFailed : text.searching}
						</p>
					)}
					{matches.length > 0 && (
						<CommandGroup>
							{matches.map((entry) => (
								<CommandItem key={entry.url} value={entry.url} onSelect={() => go(entry.url)} className="cursor-pointer p-0 [&>svg]:hidden">
									{/* A link of its own, so that it opens in a new tab like any other. */}
									<a
										href={entry.url}
										tabIndex={-1}
										onClick={(event) => {
											event.stopPropagation();
											if (!(event.metaKey || event.ctrlKey || event.shiftKey)) change(false);
										}}
										className="grid min-w-0 flex-1 gap-0.5 px-3 py-2"
									>
										<span className="flex min-w-0 items-baseline gap-2">
											<span className="truncate font-medium">{entry.heading || entry.page}</span>
											{entry.heading && <span className="max-w-1/2 shrink-0 truncate text-xs text-muted-foreground">{entry.page}</span>}
										</span>
										<span className="truncate text-xs text-muted-foreground">
											<Marked text={excerpt(entry.text, words)} words={words} />
										</span>
									</a>
								</CommandItem>
							))}
						</CommandGroup>
					)}
				</CommandList>
				<p className="flex items-center gap-3 px-3 py-2 text-xs text-muted-foreground max-sm:hidden">
					<span className="flex items-center gap-1">
						<Kbd>↑↓</Kbd>
						{text.navigate}
					</span>
					<span className="flex items-center gap-1">
						<Kbd>↵</Kbd>
						{text.open}
					</span>
					<span className="flex items-center gap-1">
						<Kbd>Esc</Kbd>
						{text.close}
					</span>
				</p>
			</Command>
		</CommandDialog>
	);
}
