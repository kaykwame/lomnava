import { defineConfig } from '@playwright/test';

/** Unusual ports, so a run never tests whatever else is up on this machine. */
const port = 41290;
const brokenDbPort = 41291;
/** The same site with a database that can't be reached. See "without a database". */
export const brokenDbUrl = `http://localhost:${brokenDbPort}`;

// Tests run against the production build, because that is what visitors get: a font
// blocked by the Content-Security-Policy, for one, doesn't show on the dev server.
// Windows is the exception. There @sveltejs/adapter-vercel can only package a build
// with Developer Mode on (see README), so the dev server stands in.
const windows = process.platform === 'win32';

function serve(port: number, mode: string, databaseUrl: string) {
	return {
		// Vite allows one server per project and mode. With modes of their own, these can
		// run next to a `npm run dev`.
		command: `npm run ${windows ? 'dev' : 'preview'} -- --port ${port} --strictPort --mode ${mode}`,
		port,
		// Wins over .env, so the tests never read (or depend on) the real menu.
		env: { DATABASE_URL: databaseUrl }
	};
}

const site = serve(port, 'e2e', '');
const siteWithBrokenDb = serve(
	brokenDbPort,
	'e2e-broken-db',
	'postgresql://kitchen:not-a-password@menu.invalid/lomnava'
);

export default defineConfig({
	testMatch: '**/*.{e2e,test}.{ts,js}',
	fullyParallel: true,
	use: {
		baseURL: `http://localhost:${port}`,
		contextOptions: { reducedMotion: 'reduce' }
	},
	// Started in this order, so the second one finds the build in place.
	webServer: [
		windows ? site : { ...site, command: `npm run build && ${site.command}` },
		siteWithBrokenDb
	]
});
