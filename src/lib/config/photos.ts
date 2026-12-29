/**
 * Credits for every photo on the site, shown on the about page. The licences
 * require them: when a photo is replaced by the kitchen's own, remove its line.
 */
export interface PhotoCredit {
	/** Title on Wikimedia Commons. */
	title: string;
	author: string;
	licence: string;
	licenceUrl: string;
	sourceUrl: string;
}

const licences = {
	'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
	'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
	CC0: 'https://creativecommons.org/publicdomain/zero/1.0/'
} as const;

function credit(title: string, author: string, licence: keyof typeof licences): PhotoCredit {
	return {
		title,
		author,
		licence,
		licenceUrl: licences[licence],
		sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(title.replaceAll(' ', '_'))}.jpg`
	};
}

export const photoCredits: PhotoCredit[] = [
	credit('Ga kenkey in a pot on fire', 'Edithobayaa1', 'CC BY-SA 4.0'),
	credit('Kenkey Ghanaian', 'Warmglow', 'CC BY-SA 4.0'),
	credit('Kenkey with Fish Stew', 'SAgbley', 'CC BY-SA 4.0'),
	credit('Banku and Tilapia 1', 'SAgbley', 'CC BY-SA 4.0'),
	credit('Grilled Tilapia with salad and shito on the side', 'Maame1Yaa', 'CC BY-SA 4.0'),
	credit('Grilled tilapia with banku', 'sshreeves', 'CC BY 2.0'),
	credit('Waakye101', 'Xibitgh', 'CC BY-SA 4.0'),
	credit('Jollof Rice with Stew', 'Noahalorwu', 'CC BY-SA 4.0'),
	credit('Beans with Fried Plantain', 'Flixtey', 'CC BY-SA 4.0'),
	credit('“Kelewele” in Ghana', 'Edithobayaa1', 'CC BY-SA 4.0'),
	credit('Ghanaian shito', 'Umuhiera', 'CC0'),
	credit('Sobolo', 'Noahalorwu', 'CC BY-SA 4.0'),
	credit('Brukina', 'Kwameghana', 'CC BY-SA 4.0')
];
