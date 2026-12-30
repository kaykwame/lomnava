/**
 * Single edit point for every real-world fact about the eatery.
 * Anything marked TODO is a placeholder awaiting the owner's real details.
 */

export type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface OpeningWindow {
	/** Contiguous run of days sharing the same hours. */
	days: Day[];
	/** 24h "HH:MM", Amsterdam time. A close at or before open means after midnight. */
	open: string;
	close: string;
}

export const site = {
	name: 'Lomnava Kenkey House',
	/**
	 * Where the site is live, without a slash at the end. Link previews need it to exist.
	 * TODO: the eatery's own domain, once it has one.
	 */
	url: 'https://lomnava.vercel.app',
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
	closedDays: ['mon'] as Day[],
	/**
	 * One-off closures as "YYYY-MM-DD" (holidays, time off). The site says "Open"
	 * from the hours above, so a day the kitchen stays shut has to be listed here.
	 * The opening hours announce it from a week ahead.
	 */
	closedDates: ['2027-01-01'] as string[]
} as const;

export type Site = typeof site;

/** The address in two parts, for the street sign and the number next to the door. */
export const [streetName, houseNumber] = site.address.street.split(/ (?=\d)/);

/** Ways to reach the kitchen, ready for an href. */
export const links = {
	call: `tel:${site.phone.replaceAll(' ', '')}`,
	whatsapp: `https://wa.me/${site.whatsapp}`,
	email: `mailto:${site.email}`,
	directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${site.address.street}, ${site.address.city}`)}`
} as const;
