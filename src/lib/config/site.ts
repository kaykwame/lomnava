/**
 * Single edit point for every real-world fact about the eatery.
 * Anything marked TODO is a placeholder awaiting the owner's real details.
 */

export type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface OpeningWindow {
	/** Contiguous run of days sharing the same hours. */
	days: Day[];
	/** 24h "HH:MM" */
	open: string;
	close: string;
}

export const site = {
	name: 'Lomnava Kenkey House',
	/** TODO: replace with the real production domain before launch. */
	url: 'https://lomnava.example',
	address: {
		street: 'Hogevecht 1',
		/** TODO: verify full postal code (1102 ··) */
		postalCode: '1102',
		city: 'Amsterdam',
		country: 'NL'
	},
	/** TODO: real phone number */
	phone: '+31 20 000 0000',
	/** TODO: real WhatsApp number in wa.me format (country code, no plus) */
	whatsapp: '31600000000',
	/** TODO: real email address */
	email: 'hello@lomnava.example',
	mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hogevecht+1+Amsterdam',
	/** TODO: real opening hours */
	opening: [
		{ days: ['tue', 'wed', 'thu', 'fri', 'sat', 'sun'], open: '11:00', close: '20:00' }
	] as OpeningWindow[],
	closedDays: ['mon'] as Day[]
} as const;

export type Site = typeof site;
