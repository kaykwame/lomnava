import type { Category } from '$lib/types';
import { getSql } from './client.ts';
import { fallbackCategories } from './fallback.ts';

interface CategoryRow {
	id: string;
	slug: string;
	name_en: string;
	name_nl: string;
	sort_order: number;
}

function toCategory(row: CategoryRow): Category {
	return {
		id: row.id,
		slug: row.slug,
		nameEn: row.name_en,
		nameNl: row.name_nl,
		sortOrder: row.sort_order
	};
}

export async function getCategories(): Promise<Category[]> {
	const sql = getSql();
	if (!sql) return fallbackCategories;

	const rows = (await sql`
		select id, slug, name_en, name_nl, sort_order
		from categories
		order by sort_order, slug
	`) as CategoryRow[];

	return rows.map(toCategory);
}
