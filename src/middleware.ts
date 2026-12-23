import { defineMiddleware } from 'astro:middleware';
import { markChinese } from './lib/lineBreaks';

export const onRequest = defineMiddleware(async ({ url }, next) => {
	const response = await next();
	if (!url.pathname.startsWith('/zh/') || !response.headers.get('content-type')?.includes('text/html')) return response;
	return new Response(markChinese(await response.text()), response);
});
