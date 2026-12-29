import { site } from '$lib/config/site';
import type { RequestHandler } from './$types';

/** Served from code so the domain only has to be right in src/lib/config/site.ts. */
export const GET: RequestHandler = () => {
	const body = ['User-agent: *', 'Disallow: /admin', '', `Sitemap: ${site.url}/sitemap.xml`, ''];

	return new Response(body.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'max-age=3600' }
	});
};
