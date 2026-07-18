/**
 * Shared domain types — the read model the site renders from.
 * Plain TypeScript, no dependencies; reused later by the v2 admin console.
 * (v2 will add Order / OrderItem / OrderStatus here.)
 */

export interface Category {
	id: string;
	slug: string;
	nameEn: string;
	nameNl: string;
	sortOrder: number;
}

export interface Product {
	id: string;
	categoryId: string;
	slug: string;
	/** Dish names are proper nouns (Kenkey, Waakye) — not translated. */
	name: string;
	descriptionEn: string;
	descriptionNl: string;
	/** Integer euro cents. */
	priceCents: number;
	imageUrl: string | null;
	isAvailable: boolean;
	isFeatured: boolean;
	sortOrder: number;
}

export interface MenuCategory extends Category {
	products: Product[];
}
