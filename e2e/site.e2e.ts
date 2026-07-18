import { expect, test } from '@playwright/test';

// Runs against the production build (see playwright.config.ts webServer) with
// DATABASE_URL unset, so pages render from the typed fallback dataset — the
// same data seed.sql inserts.

test('home renders in English with hero and menu CTA', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveTitle(/Lomnava Kenkey House/);
	await expect(page.getByRole('heading', { level: 1 })).toContainText('Proper kenkey');
	await expect(page.getByRole('link', { name: 'See the menu' })).toBeVisible();
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('home renders in Dutch under /nl with lang attribute', async ({ page }) => {
	await page.goto('/nl');
	await expect(page.getByRole('heading', { level: 1 })).toContainText('Echte kenkey');
	await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
});

test('menu shows categories and the live sold-out badge from the data layer', async ({ page }) => {
	await page.goto('/menu');
	await expect(page.getByRole('heading', { name: 'The menu' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Kenkey with fried fish & shito' })).toBeVisible();
	// Brukina is is_available = false in the dataset — the badge must render.
	await expect(page.getByRole('heading', { name: 'Brukina' })).toBeVisible();
	await expect(page.getByText('Sold out')).toBeVisible();
});

test('language toggle keeps the current page', async ({ page }) => {
	await page.goto('/menu');
	await page.getByRole('link', { name: 'Nederlands' }).click();
	await expect(page).toHaveURL('/nl/menu');
	await expect(page.getByRole('heading', { name: 'De menukaart' })).toBeVisible();
	await expect(page.getByText('Uitverkocht')).toBeVisible();
});

test('sitemap lists both locales with hreflang alternates', async ({ request }) => {
	const res = await request.get('/sitemap.xml');
	expect(res.status()).toBe(200);
	const body = await res.text();
	expect(body).toContain('/nl/menu');
	expect(body).toContain('hreflang="en"');
	expect(body).toContain('hreflang="nl"');
});

test('home page carries Restaurant JSON-LD', async ({ page }) => {
	await page.goto('/');
	const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
	expect(jsonLd).toBeTruthy();
	const data = JSON.parse(jsonLd as string);
	expect(data['@type']).toBe('Restaurant');
	expect(data.address.streetAddress).toBe('Hogevecht 1');
	expect(data.servesCuisine).toBe('Ghanaian');
});
