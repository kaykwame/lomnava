import type { Handle } from '@sveltejs/kit';
import { pathLocale } from '$lib/i18n';

/** Sent with every page. The Content-Security-Policy is set in vite.config.ts. */
const securityHeaders = {
	'X-Content-Type-Options': 'nosniff',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'Permissions-Policy': 'camera=(), geolocation=(), microphone=(), payment=()'
};

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event, {
		// Stamp the correct lang attribute (see %lang% in app.html) per request.
		transformPageChunk: ({ html }) => html.replace('%lang%', pathLocale(event.url.pathname)),
		// The two latin fonts every page needs, so headlines don't reflow when they arrive.
		preload: ({ type, path }) =>
			type === 'js' ||
			type === 'css' ||
			(type === 'font' && /-latin-(wght|400)-.*\.woff2$/.test(path))
	});

	for (const [name, value] of Object.entries(securityHeaders)) response.headers.set(name, value);
	return response;
};
