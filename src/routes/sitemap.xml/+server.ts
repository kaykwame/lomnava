import { site } from '$lib/config/site';
import { localeHref } from '$lib/i18n';
import type { RequestHandler } from './$types';

const paths = ['/', '/menu', '/about', '/contact'];

export const GET: RequestHandler = () => {
	const urls = paths
		.map((path) => {
			const en = site.url + localeHref('en', path);
			const nl = site.url + localeHref('nl', path);
			const alternates =
				`<xhtml:link rel="alternate" hreflang="en" href="${en}"/>` +
				`<xhtml:link rel="alternate" hreflang="nl" href="${nl}"/>`;
			return `<url><loc>${en}</loc>${alternates}</url><url><loc>${nl}</loc>${alternates}</url>`;
		})
		.join('');

	const body =
		'<?xml version="1.0" encoding="UTF-8"?>' +
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
		urls +
		'</urlset>';

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'max-age=3600' }
	});
};
