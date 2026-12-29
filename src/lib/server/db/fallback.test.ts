import { expect, test } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { fallbackCategories, fallbackProducts } from './fallback';

// The fallback menu promises to be the same as db/seed.sql. Comparing the values
// row by row keeps that true when somebody edits only one of the two.

const seed = readFileSync('db/seed.sql', 'utf8');

/** A JS value the way seed.sql writes it. */
const sql = (value: string) => `'${value.replaceAll("'", "''")}'`;
const squash = (text: string) => text.replace(/\s+/g, ' ');

test('fallback categories match seed.sql', () => {
	for (const c of fallbackCategories) {
		const row = [sql(c.slug), sql(c.nameEn), sql(c.nameNl), c.sortOrder].join(', ');
		expect(squash(seed), c.slug).toContain(`(${row})`);
	}
	expect(seed.match(/^\t\('/gm)).toHaveLength(fallbackCategories.length);
});

test('fallback dishes match seed.sql', () => {
	for (const p of fallbackProducts) {
		const category = fallbackCategories.find((c) => c.id === p.categoryId);
		const row = [
			`(select id from categories where slug = ${sql(category?.slug ?? '')})`,
			...[p.slug, p.name, p.descriptionEn, p.descriptionNl].map(sql),
			p.priceCents,
			p.isAvailable,
			p.isFeatured,
			p.sortOrder
		].join(', ');
		expect(squash(seed), p.slug).toContain(`(${row})`);
	}
	expect(seed.match(/^\t\(\(select id/gm)).toHaveLength(fallbackProducts.length);
});

test('every dish has its photo in both sizes', () => {
	for (const p of fallbackProducts) {
		expect(p.imageUrl).toBe(`/dishes/${p.slug}.webp`);
		expect(existsSync(`static/dishes/${p.slug}.webp`), p.slug).toBe(true);
		expect(existsSync(`static/dishes/${p.slug}-400.webp`), p.slug).toBe(true);
	}
});
