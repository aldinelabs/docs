const words = new Intl.Segmenter('zh', { granularity: 'word' });

/** Elements left alone, tags (a quoted attribute may hold ">"), then text. React hydrates an island, so its text is not touched. */
const PARTS = /<(script|style|pre|code|svg|textarea|astro-island)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g;
const HAN = /\p{Script=Han}/u;

/** Lets a line of Chinese end only between words, see `:has(wbr)` in global.css. */
function markWords(text: string): string {
	let marked = '';
	let previous = '';
	for (const { segment, isWordLike } of words.segment(text)) {
		// Around punctuation and spaces the browser knows where a line may end.
		if (isWordLike && previous && (HAN.test(previous) || HAN.test(segment))) marked += '<wbr>';
		marked += segment;
		previous = isWordLike ? segment : '';
	}
	return marked;
}

const markHtml = (html: string) => html.replace(PARTS, (part) => (part[0] === '<' || !HAN.test(part) ? part : markWords(part)));

/** The page with its Chinese marked, but for pages to read, whose lines fill the column. */
export function markChinese(html: string): string {
	const start = html.indexOf('<main');
	const end = html.indexOf('</main>');
	if (start < 0 || end < 0 || html.includes('class="prose')) return html;
	return html.slice(0, start) + markHtml(html.slice(start, end)) + html.slice(end);
}
