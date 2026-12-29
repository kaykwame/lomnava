import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	build: {
		// Vite tucks files under 4 kB into the CSS. For fonts that makes everybody download
		// subsets few pages need, and the Content-Security-Policy below blocks them anyway.
		assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined)
	},
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true,

				// Svelte 5.63 deprecates {@const}, and the root component SvelteKit 2 generates
				// uses it. That isn't ours to fix, so it doesn't get to fill the terminal.
				warningFilter: ({ code, filename }) =>
					!(code === 'const_tag_deprecated' && filename?.includes('.svelte-kit'))
			},

			// Frankfurt: next to the visitors in Amsterdam and to the database (db/README.md).
			// Vercel's default is Washington, D.C., which adds two ocean crossings to every page.
			adapter: adapter({ regions: ['fra1'] }),

			// Content-Security-Policy. SvelteKit adds a nonce for its own inline script.
			csp: {
				directives: {
					'default-src': ['self'],
					// https: because products.image_url may point at a photo hosted elsewhere.
					'img-src': ['self', 'data:', 'https:'],
					// style="…" attributes can't carry a nonce.
					'style-src': ['self', 'unsafe-inline'],
					'object-src': ['none'],
					'base-uri': ['self'],
					'form-action': ['self'],
					'frame-ancestors': ['none']
				}
			}
		})
	]
});
