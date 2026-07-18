import { getMenu } from '$lib/server/db/products';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { menu: await getMenu() };
};
