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

/** The same page in the other locale (language toggle, hreflang alternates). */
export function alternateHref(current: Locale, pathname: string): string {
	const bare = pathname.replace(/^\/nl(?=\/|$)/, '') || '/';
	return current === 'nl' ? bare : localeHref('nl', bare);
}
