import type { Category, MenuCategory, Product } from '$lib/types';

/**
 * Typed mirror of db/seed.sql, served whenever DATABASE_URL is unset.
 * Keep the two in sync: this file proves the UI against realistic data
 * (including a sold-out item) before the Neon project exists.
 */

export const fallbackCategories: Category[] = [
	{
		id: 'cat-kenkey',
		slug: 'kenkey-corner',
		nameEn: 'The kenkey corner',
		nameNl: 'De kenkeyhoek',
		sortOrder: 1
	},
	{
		id: 'cat-street',
		slug: 'street-classics',
		nameEn: 'Street classics',
		nameNl: 'Straatklassiekers',
		sortOrder: 2
	},
	{
		id: 'cat-sides',
		slug: 'sides-extras',
		nameEn: 'Sides & extras',
		nameNl: "Bijgerechten & extra's",
		sortOrder: 3
	},
	{ id: 'cat-drinks', slug: 'drinks', nameEn: 'Drinks', nameNl: 'Dranken', sortOrder: 4 }
];

export const fallbackProducts: Product[] = [
	{
		id: 'p-kenkey-fish',
		categoryId: 'cat-kenkey',
		slug: 'kenkey-fried-fish-shito',
		name: 'Kenkey with fried fish & shito',
		descriptionEn:
			'Ga-style fermented corn kenkey with crisp-fried fish, fresh ground pepper and our dark, smoky shito.',
		descriptionNl:
			'Ga-kenkey van gefermenteerde maïs met krokant gebakken vis, versgemalen peper en onze donkere, rokerige shito.',
		priceCents: 1250,
		imageUrl:
			'https://images.unsplash.com/photo-1593252719532-53f183016149?auto=format&fit=crop&w=800&q=80',
		isAvailable: true,
		isFeatured: true,
		sortOrder: 1
	},
	{
		id: 'p-kenkey-tilapia',
		categoryId: 'cat-kenkey',
		slug: 'kenkey-grilled-tilapia',
		name: 'Kenkey with grilled tilapia',
		descriptionEn:
			'Charcoal-grilled whole tilapia beside soft kenkey, with pepper sauce and sliced onion-tomato salad.',
		descriptionNl:
			'Hele tilapia van de houtskoolgrill naast zachte kenkey, met pepersaus en een salade van ui en tomaat.',
		priceCents: 1550,
		imageUrl: null,
		isAvailable: true,
		isFeatured: false,
		sortOrder: 2
	},
	{
		id: 'p-banku-tilapia',
		categoryId: 'cat-street',
		slug: 'banku-tilapia',
		name: 'Banku with grilled tilapia',
		descriptionEn:
			'Smooth fermented corn-and-cassava banku with grilled tilapia, hot pepper and fresh tomato gravy.',
		descriptionNl:
			'Zachte banku van gefermenteerde maïs en cassave met gegrilde tilapia, hete peper en frisse tomatensaus.',
		priceCents: 1500,
		imageUrl:
			'https://images.unsplash.com/photo-1718942899999-b3da4177ee2a?auto=format&fit=crop&w=800&q=80',
		isAvailable: true,
		isFeatured: true,
		sortOrder: 1
	},
	{
		id: 'p-waakye',
		categoryId: 'cat-street',
		slug: 'waakye',
		name: 'Waakye',
		descriptionEn:
			'Rice and beans slow-cooked with millet leaves, served with gari, spaghetti, boiled egg and shito.',
		descriptionNl:
			'Rijst en bonen, langzaam gegaard met gierstbladeren, geserveerd met gari, spaghetti, gekookt ei en shito.',
		priceCents: 1100,
		imageUrl: null,
		isAvailable: true,
		isFeatured: false,
		sortOrder: 2
	},
	{
		id: 'p-jollof',
		categoryId: 'cat-street',
		slug: 'jollof-chicken',
		name: 'Jollof rice with chicken',
		descriptionEn:
			'Smoky party-style jollof rice with slow-roasted chicken and fried plantain on the side.',
		descriptionNl:
			'Rokerige jollofrijst zoals op een Ghanees feest, met langzaam geroosterde kip en gebakken bakbanaan.',
		priceCents: 1200,
		imageUrl:
			'https://images.unsplash.com/photo-1569058242252-623df46b5025?auto=format&fit=crop&w=800&q=80',
		isAvailable: true,
		isFeatured: true,
		sortOrder: 3
	},
	{
		id: 'p-red-red',
		categoryId: 'cat-street',
		slug: 'red-red',
		name: 'Red red',
		descriptionEn:
			'Black-eyed bean stew in palm oil with fried ripe plantain — hearty, sweet and smoky.',
		descriptionNl:
			'Stoofpot van zwarte-ogenbonen in palmolie met gebakken rijpe bakbanaan — stevig, zoet en rokerig.',
		priceCents: 1050,
		imageUrl: null,
		isAvailable: true,
		isFeatured: false,
		sortOrder: 4
	},
	{
		id: 'p-kelewele',
		categoryId: 'cat-sides',
		slug: 'kelewele',
		name: 'Kelewele',
		descriptionEn:
			'Ripe plantain cubes tossed in ginger, chilli and cloves, fried until caramelised.',
		descriptionNl:
			'Blokjes rijpe bakbanaan met gember, chili en kruidnagel, gefrituurd tot ze karamelliseren.',
		priceCents: 550,
		imageUrl: null,
		isAvailable: true,
		isFeatured: false,
		sortOrder: 1
	},
	{
		id: 'p-extra-shito',
		categoryId: 'cat-sides',
		slug: 'extra-shito',
		name: 'Extra shito',
		descriptionEn: 'A pot of our house shito — slow-fried pepper sauce with dried fish and shrimp.',
		descriptionNl:
			'Een potje van onze huisgemaakte shito — langzaam gebakken pepersaus met gedroogde vis en garnalen.',
		priceCents: 150,
		imageUrl: null,
		isAvailable: true,
		isFeatured: false,
		sortOrder: 2
	},
	{
		id: 'p-sobolo',
		categoryId: 'cat-drinks',
		slug: 'sobolo',
		name: 'Sobolo',
		descriptionEn: 'Chilled hibiscus drink brewed with ginger and pineapple peel.',
		descriptionNl: 'Gekoelde hibiscusdrank, gebrouwen met gember en ananasschil.',
		priceCents: 350,
		imageUrl: null,
		isAvailable: true,
		isFeatured: false,
		sortOrder: 1
	},
	{
		id: 'p-brukina',
		categoryId: 'cat-drinks',
		slug: 'brukina',
		name: 'Brukina',
		descriptionEn: 'Creamy millet-and-milk drink, served ice cold.',
		descriptionNl: 'Romige drank van gierst en melk, ijskoud geserveerd.',
		priceCents: 400,
		imageUrl: null,
		isAvailable: false,
		isFeatured: false,
		sortOrder: 2
	}
];

export function fallbackMenu(): MenuCategory[] {
	return fallbackCategories.map((category) => ({
		...category,
		products: fallbackProducts.filter((p) => p.categoryId === category.id)
	}));
}
