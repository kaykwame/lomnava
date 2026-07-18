import { error } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

/**
 * v2 admin console guard scaffold — no admin pages exist yet, and this guard
 * 404s anything that lands under /admin until real auth arrives.
 *
 * When building the admin console (see ARCHITECTURE.md § "How to add the
 * admin console"), replace the 404 with a session check:
 *   - unauthenticated → redirect(303, '/admin/login')
 *   - authenticated   → return { user }
 */
export const load: LayoutServerLoad = () => {
	error(404, 'Not found');
};
