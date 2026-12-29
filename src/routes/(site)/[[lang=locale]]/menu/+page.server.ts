import { orNull } from '$lib/server/db/client';
import { getMenu } from '$lib/server/db/products';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const menu = await orNull(getMenu());
	const filled = menu?.filter((category) => category.products.length > 0);
	return { menu: filled?.length ? filled : null };
};
