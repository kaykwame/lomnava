import { resolveLocale } from '$lib/i18n';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params }) => {
	return { locale: resolveLocale(params.lang) };
};
