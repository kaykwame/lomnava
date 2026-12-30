import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { site } from '../src/lib/config/site';
import { getDict, intlTag, localeHref } from '../src/lib/i18n';
import { fallbackProducts } from '../src/lib/server/db/fallback';
import { brokenDbUrl } from '../playwright.config';

// Runs against the production build (see playwright.config.ts) with DATABASE_URL empty,
// so pages render from the typed fallback dataset — the same data seed.sql inserts.

const phone = { width: 390, height: 844 };
const desktop = { width: 1440, height: 900 };

/** Every public page, in both languages. */
const everyPage = ['/', '/menu', '/about', '/contact'].flatMap((path) => [
	path,
	localeHref('nl', path)
]);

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

test('mobile header shows a burger that opens the nav', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 700 });
	await page.goto('/');
	// stable locator: the accessible name flips between Open menu/Close menu
	const burger = page.locator('button[aria-controls="mobile-nav"]');
	await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
	// retry the click: it can land before hydration attaches the handler
	await expect(async () => {
		await burger.click();
		await expect(burger).toHaveAttribute('aria-expanded', 'true', { timeout: 500 });
	}).toPass();
	await page.getByRole('link', { name: 'About' }).click();
	await expect(page).toHaveURL('/about');
	// panel closes after navigation
	await expect(burger).toHaveAttribute('aria-expanded', 'false');
});

test('Escape closes the phone menu and puts focus back on its button', async ({ page }) => {
	await page.setViewportSize(phone);
	await page.goto('/', { waitUntil: 'networkidle' });
	const burger = page.locator('button[aria-controls="mobile-nav"]');
	await burger.click();
	await page.locator('#mobile-nav').getByRole('link', { name: 'About' }).focus();
	await page.keyboard.press('Escape');
	await expect(burger).toHaveAttribute('aria-expanded', 'false');
	await expect(burger).toBeFocused();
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

test('menu structured data lists every dish, sold-out ones included', async ({ page }) => {
	await page.goto('/nl/menu');
	const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
	const sections: { hasMenuItem: { name: string; offers: { availability: string } }[] }[] =
		JSON.parse(jsonLd as string).hasMenu.hasMenuSection;
	const dishes = sections.flatMap((section) => section.hasMenuItem);
	expect(dishes).toHaveLength(fallbackProducts.length);
	expect(dishes.find((dish) => dish.name === 'Brukina')?.offers.availability).toContain('SoldOut');
});

for (const locale of ['en', 'nl'] as const) {
	test(`the opening hours name a closing day (${locale})`, async ({ page }) => {
		const [date] = site.closedDates;
		test.skip(!date, 'site.ts lists no closing days');
		const dict = getDict(locale);
		const name = new Intl.DateTimeFormat(intlTag(locale), {
			timeZone: 'UTC',
			day: 'numeric',
			month: 'long'
		}).format(new Date(date));

		// Only the browser believes it is that day, like a page left open overnight.
		await page.clock.install({ time: `${date}T11:00Z` });
		await page.goto(localeHref(locale, '/contact'));
		const line = page.getByRole('main').getByRole('listitem').filter({ hasText: name });
		await expect(line).toContainText(`(${dict.status.today})`);
		await expect(line).toContainText(dict.footer.closed);
	});
}

test('html lang follows the language toggle, which changes page without a reload', async ({
	page
}) => {
	await page.goto('/about', { waitUntil: 'networkidle' });
	await page.evaluate(() => Object.assign(window, { stillHere: true }));
	await page.getByRole('link', { name: 'Nederlands' }).click();
	await expect(page).toHaveURL('/nl/about');
	await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
	expect(await page.evaluate(() => 'stillHere' in window)).toBe(true);
});

test('a dish on the home page links to its place on the menu', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Jollof rice with chicken' }).click();
	await expect(page).toHaveURL('/menu#jollof-chicken');
	await expect(page.locator('#jollof-chicken')).toBeInViewport();
});

test('phones get a quick bar, with calling instead of a menu link on the menu', async ({
	page
}) => {
	await page.setViewportSize(phone);
	const actions = page.getByRole('navigation', { name: 'Quick actions' }).getByRole('link');
	await page.goto('/');
	await expect(actions).toHaveText(['Menu', 'Directions', 'WhatsApp']);
	await page.goto('/menu');
	await expect(actions).toHaveText(['Call', 'Directions', 'WhatsApp']);
});

for (const [path, lang, title] of [
	['/nope', 'en', 'This plate is empty'],
	['/nl/nope', 'nl', 'Dit bord is leeg']
]) {
	test(`${path} is a 404 in its own language`, async ({ page }) => {
		const response = await page.goto(path);
		expect(response?.status()).toBe(404);
		await expect(page.locator('html')).toHaveAttribute('lang', lang);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
	});
}

test('pages carry the security headers', async ({ request }) => {
	const headers = (await request.get('/')).headers();
	expect(headers['content-security-policy']).toMatch(/script-src 'self' 'nonce-/);
	expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
	expect(headers['x-content-type-options']).toBe('nosniff');
	expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
});

test.describe('without a database', () => {
	test.use({ baseURL: brokenDbUrl });

	test('the menu page says so and offers the phone', async ({ page }) => {
		const response = await page.goto('/menu');
		expect(response?.status()).toBe(200);
		await expect(page.getByRole('heading', { name: 'The board is down' })).toBeVisible();
		await expect(page.getByRole('main').getByRole('link', { name: 'Call us' })).toBeVisible();
	});

	test('the home page leaves the dishes out', async ({ page }) => {
		const response = await page.goto('/');
		expect(response?.status()).toBe(200);
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'From the kitchen today' })).toHaveCount(0);
	});
});

for (const path of everyPage) {
	test(`${path} loads everything from the site itself, without errors`, async ({
		page,
		baseURL
	}) => {
		const elsewhere: string[] = [];
		const errors: string[] = [];
		page.on('request', (request) => {
			if (!/^(data|blob):/.test(request.url()) && new URL(request.url()).origin !== baseURL) {
				elsewhere.push(request.url());
			}
		});
		page.on('pageerror', (error) => errors.push(error.message));
		page.on('console', (message) => {
			if (message.type() === 'error') errors.push(message.text());
		});

		await page.goto(path, { waitUntil: 'networkidle' });
		const broken = await page.locator('img').evaluateAll(async (images: HTMLImageElement[]) => {
			for (const image of images) image.loading = 'eager';
			await Promise.all(images.map((image) => image.decode().catch(() => {})));
			return images.filter((image) => !image.naturalWidth).map((image) => image.src);
		});

		expect(elsewhere).toEqual([]);
		expect(errors).toEqual([]);
		expect(broken).toEqual([]);
	});

	// The headlines are as wide as the page, and sections hide what sticks out, so a
	// word that doesn't fit would be cut off without anybody noticing.
	test(`${path} fits every screen width`, async ({ page }) => {
		await page.goto(path);
		await page.evaluate(() => document.fonts.ready);
		for (const width of [320, 390, 640, 768, 1024, 1440, 1920]) {
			await page.setViewportSize({ width, height: 800 });
			const cutOff = await page.evaluate(() => {
				const screen = document.documentElement.clientWidth;
				const scrolls = (el: Element | null): boolean =>
					!!el && (getComputedStyle(el).overflowX === 'auto' || scrolls(el.parentElement));
				return [...document.querySelectorAll('h1, h2, h3, p, li, dt, dd, address, a')]
					.filter((el) => {
						const text = document.createRange();
						text.selectNodeContents(el);
						const boxes = [...text.getClientRects()].filter((box) => box.width > 1);
						return boxes.some((box) => box.left < -1 || box.right > screen + 1) && !scrolls(el);
					})
					.map((el) => el.textContent.trim().slice(0, 40));
			});
			expect(cutOff, `cut off at ${width}px`).toEqual([]);
		}
	});
}

for (const path of [...everyPage, '/nope']) {
	for (const [device, viewport] of Object.entries({ phone, desktop })) {
		test(`${path} has no accessibility violations on a ${device}`, async ({ page }) => {
			await page.setViewportSize(viewport);
			await page.goto(path);
			const { violations } = await new AxeBuilder({ page }).analyze();
			expect(
				violations.map((v) => `${v.id} on ${v.nodes.map((n) => n.target).join(', ')}`)
			).toEqual([]);
		});
	}
}
