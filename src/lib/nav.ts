import type { Doc, TreeNode } from './docs';
import { docUrl } from './docs';

/** A page in the sidebar, as plain data that the browser can be given. */
export interface NavPage {
	title: string;
	href: string;
	current: boolean;
	/** Listed only while this flag is on. */
	flag?: string;
	children: NavPage[];
}

const page = (doc: Doc, current: string | undefined, children: NavPage[] = []): NavPage => ({
	title: doc.title,
	href: docUrl(doc.locale, doc.product, doc.slug),
	current: doc.slug === current,
	flag: doc.flag,
	children,
});

/** `current` is the slug of the page being shown. */
export function navOf(tree: TreeNode[], current?: string): NavPage[] {
	return tree.map(({ doc, children }) => page(doc, current, children.map((child) => page(child, current))));
}
