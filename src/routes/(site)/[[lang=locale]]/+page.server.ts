import { orNull } from '$lib/server/db/client';
import { getFeaturedDishes } from '$lib/server/db/products';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { featured: await orNull(getFeaturedDishes()) };
};
