import { defineConfig } from '@playwright/test';

export default defineConfig({
	// The dev server, not build+preview: @sveltejs/adapter-vercel's packaging step
	// needs symlink permission that Windows only grants with Developer Mode (see
	// README). Vercel's Linux build is unaffected. The dev server runs the same
	// SSR + load functions the production build does.
	webServer: { command: 'npm run dev', port: 5173, reuseExistingServer: true },
	testMatch: '**/*.e2e.{ts,js}'
});
