/** The search index: one entry for the beginning of each page and one for each of its sections. */
export interface SearchEntry {
	/** Title of the page. */
	page: string;
	/** Heading of the section; empty for the beginning of the page. */
	heading: string;
	url: string;
	text: string;
	/** The flag the page is behind: it is found only while the flag is on. */
	flag?: string;
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function plain(html: string): string {
	return html
		.replace(/<svg\b[\s\S]*?<\/svg>/g, '')
		// Inline elements join their text; the others part it.
		.replace(/<\/?(?:a|b|code|em|i|kbd|span|strong|sub|sup)\b[^>]*>/g, '')
		.replace(/<[^>]*>/g, ' ')
		.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (whole, hex, decimal, name) =>
			hex ? String.fromCodePoint(parseInt(hex, 16)) : decimal ? String.fromCodePoint(Number(decimal)) : (entities[name] ?? whole),
		)
		.replace(/\s+/g, ' ')
		.trim();
}

/** A block behind a flag, which holds paragraphs and no other block. */
const FLAGGED = /<div data-flag="[^"]*">[\s\S]*?<\/div>/g;

/** Splits a rendered page at its headings, whose ids are the anchors on the page. Blocks behind a flag are left out. */
export function sectionsOf(page: string, url: string, rendered: string, flag?: string): SearchEntry[] {
	const html = rendered.replace(FLAGGED, '');
	const entries: SearchEntry[] = [{ page, heading: '', url, text: '', flag }];
	let from = 0;
	for (const match of html.matchAll(/<h([1-6]) id="([^"]*)"[^>]*>([\s\S]*?)<\/h\1>/g)) {
		entries.at(-1)!.text += plain(html.slice(from, match.index));
		from = match.index + match[0].length;
		// The page's own title starts no section.
		if (match[1] !== '1') entries.push({ page, heading: plain(match[3]), url: `${url}#${match[2]}`, text: '', flag });
	}
	entries.at(-1)!.text += plain(html.slice(from));
	return entries;
}

/** The words of a query, lower case. */
export const wordsOf = (query: string) => query.toLowerCase().split(/\s+/).filter(Boolean);

/** The entries that hold every word, those with the words in a title or heading first. */
export function find(entries: SearchEntry[], query: string, limit = 30): SearchEntry[] {
	const words = wordsOf(query);
	if (words.length === 0) return entries.filter((entry) => !entry.heading);
	return entries
		.map((entry) => {
			const page = entry.page.toLowerCase();
			const heading = entry.heading.toLowerCase();
			const text = entry.text.toLowerCase();
			let score = 0;
			let own = false;
			for (const word of words) {
				// A section is not found by its page's title alone, or every section of the page would be.
				const here = heading ? (heading.includes(word) ? 10 : 0) : page.includes(word) ? 20 : 0;
				const inText = text.includes(word) ? 1 : 0;
				if (here || inText) own = true;
				else if (!page.includes(word)) return { entry, score: 0 };
				score += here + inText;
			}
			return { entry, score: own ? score : 0 };
		})
		.filter(({ score }) => score > 0)
		.sort((a, b) => b.score - a.score)
		.slice(0, limit)
		.map(({ entry }) => entry);
}

/** The part of a text around the first word found in it. */
export function excerpt(text: string, words: string[], length = 120): string {
	const lower = text.toLowerCase();
	const found = words.map((word) => lower.indexOf(word)).filter((at) => at >= 0);
	const start = Math.max(0, (found.length ? Math.min(...found) : 0) - 16);
	return `${start > 0 ? '…' : ''}${text.slice(start, start + length)}`;
}
