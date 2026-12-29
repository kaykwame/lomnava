/**
 * Every page is painted one colour, like a row of kiosks (see DESIGN.md).
 * The colours themselves live in src/routes/layout.css; the hex values here are
 * only for <meta name="theme-color">, which tints the phone's browser bar.
 */
export const paints = {
	pepper: '#d8321b',
	corn: '#ffc42e',
	onion: '#ffb9c6',
	enamel: '#1d4fbf'
} as const;

export type Paint = keyof typeof paints;

const pages: Record<string, Paint> = {
	'/': 'pepper',
	'/menu': 'corn',
	'/about': 'onion',
	'/contact': 'enamel'
};

/** Paint for a locale-less path. Anything unknown (404s) gets onion. */
export function pagePaint(path: string): Paint {
	return pages[path] ?? 'onion';
}

/** Menu categories take turns, so one added in the database gets a paint too. */
export function tablePaint(index: number): Paint {
	const turns: Paint[] = ['corn', 'pepper', 'onion', 'enamel'];
	return turns[index % turns.length];
}
