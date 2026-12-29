/**
 * A sign painter sizes the lettering to the board. CSS can't: it has no way to
 * ask how wide a text is. So this adds up the letter widths, and `sign-fit` in
 * layout.css divides the board by them.
 */

/** Tac One's capitals in thousandths of an em, read from the font file. */
// prettier-ignore
const widths: Record<string, number> = {
	A: 521, B: 507, C: 326, D: 521, E: 417, F: 404, G: 500, H: 548, I: 261, J: 261, K: 515, L: 384, M: 774,
	N: 524, O: 521, P: 495, Q: 520, R: 515, S: 315, T: 430, U: 524, V: 507, W: 766, X: 495, Y: 472, Z: 416,
	0: 494, 1: 251, 2: 454, 3: 428, 4: 476, 5: 454, 6: 473, 7: 421, 8: 487, 9: 474,
	' ': 120, '&': 586, '-': 328, '.': 215, ',': 196, ':': 215, '!': 239, '?': 363, "'": 231, '’': 227
};

/** For anything not listed: a safe guess, on the wide side. */
const other = 560;

/** Width of a sign in em. With line breaks in the text, that of the widest line. */
export function lineWidth(text: string): number {
	// Accents don't change the width, so É counts as E.
	const plain = text.toUpperCase().normalize('NFD').replace(/\p{M}/gu, '');
	const lines = plain.split('\n').map((line) => [...line]);
	return Math.max(...lines.map((l) => l.reduce((sum, c) => sum + (widths[c] ?? other), 0))) / 1000;
}

/** Width in em of the longest word, for signs that may wrap between words. */
export function wordWidth(text: string): number {
	return lineWidth(text.replaceAll(' ', '\n'));
}
