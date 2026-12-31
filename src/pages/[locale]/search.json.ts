import type { APIRoute } from 'astro';
import { locales } from '@/i18n';
import { docUrl, getDocs, pagesOf } from '@/lib/docs';
import { sectionsOf } from '@/lib/search';
import { products } from '@/products';

export function getStaticPaths() {
	return locales.map((locale) => ({ params: { locale }, props: { locale } }));
}

export const GET: APIRoute = async ({ props }) => {
	const docs = await getDocs();
	const pages = Object.keys(products).flatMap((product) => pagesOf(docs, product, props.locale));
	return Response.json(pages.flatMap((doc) => sectionsOf(doc.title, docUrl(doc.locale, doc.product, doc.slug), doc.entry.rendered?.html ?? '', doc.flag)));
};
