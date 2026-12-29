import { en } from './en.ts';
import { nl } from './nl.ts';

export type Locale = 'en' | 'nl';
export type Dict = typeof en;

export const DEFAULT_LOCALE: Locale = 'en';
export const locales: readonly Locale[] = ['en', 'nl'];

const dicts: Record<Locale, Dict> = { en, nl };

export function getDict(locale: Locale): Dict {
	return dicts[locale];
}

/** Route param → locale. Anything other than 'nl' (incl. undefined) is English. */
export function resolveLocale(param: string | undefined): Locale {
	return param === 'nl' ? 'nl' : DEFAULT_LOCALE;
}

/** Root-relative path for a locale: localeHref('nl', '/menu') → '/nl/menu'. */
export function localeHref(locale: Locale, path: string): string {
	if (locale === 'en') return path;
	return path === '/' ? '/nl' : `/nl${path}`;
}

/** The locale a path belongs to: '/nl/menu' → 'nl'. */
export function pathLocale(pathname: string): Locale {
	return resolveLocale(pathname.split('/')[1]);
}

/** The path without its locale: '/nl/menu' → '/menu'. */
export function barePath(pathname: string): string {
	return pathname.replace(/^\/nl(?=\/|$)/, '') || '/';
}

/** The same page in the other locale (language toggle, hreflang alternates). */
export function alternateHref(current: Locale, pathname: string): string {
	const bare = barePath(pathname);
	return current === 'nl' ? bare : localeHref('nl', bare);
}

/**
 * Intl tag for dates and prices. English follows Ireland, which writes €12.50 and
 * 6 January. Not en-NL: Safari reads that as "€ 12,50" and the server doesn't, so
 * prices would change after loading.
 */
export function intlTag(locale: Locale): string {
	return locale === 'nl' ? 'nl-NL' : 'en-IE';
}
