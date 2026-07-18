import type { Handle } from '@sveltejs/kit';

/** Stamp the correct lang attribute (see %lang% in app.html) per request. */
export const handle: Handle = ({ event, resolve }) => {
	const { pathname } = event.url;
	const lang = pathname === '/nl' || pathname.startsWith('/nl/') ? 'nl' : 'en';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
};
