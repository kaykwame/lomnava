import type { MenuCategory, Product } from '$lib/types';
import { getCategories } from './categories.ts';
import { getSql } from './client.ts';
import { fallbackMenu, fallbackProducts } from './fallback.ts';

interface ProductRow {
	id: string;
	category_id: string;
	slug: string;
	name: string;
	description_en: string;
	description_nl: string;
	price_cents: number;
	image_url: string | null;
	is_available: boolean;
	is_featured: boolean;
	sort_order: number;
}

function toProduct(row: ProductRow): Product {
	return {
		id: row.id,
		categoryId: row.category_id,
		slug: row.slug,
		name: row.name,
		descriptionEn: row.description_en,
		descriptionNl: row.description_nl,
		priceCents: row.price_cents,
		imageUrl: row.image_url,
		isAvailable: row.is_available,
		isFeatured: row.is_featured,
		sortOrder: row.sort_order
	};
}

/** Full menu grouped by category. Sold-out items are included (the UI badges them). */
export async function getMenu(): Promise<MenuCategory[]> {
	const sql = getSql();
	if (!sql) return fallbackMenu();

	const [categories, rows] = await Promise.all([
		getCategories(),
		sql`
			select id, category_id, slug, name, description_en, description_nl,
				price_cents, image_url, is_available, is_featured, sort_order
			from products
			order by sort_order, slug
		` as unknown as Promise<ProductRow[]>
	]);

	const products = rows.map(toProduct);
	return categories.map((category) => ({
		...category,
		products: products.filter((p) => p.categoryId === category.id)
	}));
}

/** Dishes flagged for the home page. Sold-out featured dishes stay visible, badged. */
export async function getFeaturedDishes(): Promise<Product[]> {
	const sql = getSql();
	if (!sql) return fallbackProducts.filter((p) => p.isFeatured);

	const rows = (await sql`
		select id, category_id, slug, name, description_en, description_nl,
			price_cents, image_url, is_available, is_featured, sort_order
		from products
		where is_featured
		order by sort_order, slug
	`) as ProductRow[];

	return rows.map(toProduct);
}
