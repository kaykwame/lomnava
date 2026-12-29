export const en = {
	langName: 'English',
	otherLangName: 'Nederlands',
	skipToContent: 'Skip to content',
	openMenu: 'Open menu',
	closeMenu: 'Close menu',
	nav: {
		label: 'Main',
		home: 'Home',
		menu: 'Menu',
		about: 'About',
		contact: 'Contact'
	},
	/** The bar at the bottom of the screen on phones. */
	quick: {
		label: 'Quick actions',
		directions: 'Directions',
		call: 'Call',
		whatsapp: 'WhatsApp'
	},
	tagline: 'Ghanaian kitchen in Amsterdam-Zuidoost',
	soldOut: 'Sold out',
	status: {
		open: (closes: string) => `Open until ${closes}`,
		opensToday: (opens: string) => `Closed, opens at ${opens}`,
		opensTomorrow: (opens: string) => `Closed, opens tomorrow at ${opens}`,
		opensLater: (day: string, opens: string) => `Closed, opens ${day} at ${opens}`,
		closed: 'Closed for now',
		today: 'today'
	},
	home: {
		heroTitle: 'Proper kenkey',
		heroPlace: 'in Amsterdam-Zuidoost',
		heroLead:
			'Ga-style kenkey, charcoal-grilled tilapia and Ghanaian street classics — cooked slow, seasoned loud, served the way they are at home.',
		heroAlt: 'Steaming pot packed with balls of Ga kenkey, each one twisted into corn husk',
		seeMenu: 'See the menu',
		directions: 'Get directions',
		featuredTitle: 'From the kitchen today',
		featuredLead: 'The plates we are known for. The full board changes with the market.',
		fullMenu: 'See the full menu',
		eatTitle: 'First time?\nUse your hands',
		eatLead:
			'Kenkey is a ball of fermented corn dough, steamed in its husk. A little sour, very filling, and made for dipping.',
		eatSteps: [
			{
				title: 'Unwrap',
				text: 'Peel back the corn husk. It’s the wrapper, not the food.',
				alt: 'Balls of kenkey wrapped in dried corn husk'
			},
			{
				title: 'Pinch',
				text: 'Break off a piece with your right hand and roll it between your fingers.',
				alt: 'Unwrapped ball of kenkey'
			},
			{
				title: 'Dip',
				text: 'Fresh red pepper first, then the black shito.',
				alt: 'Freshly ground red pepper in a black clay bowl'
			},
			{
				title: 'Add fish',
				text: 'A bit of fish with every bite. Repeat until the plate is empty.',
				alt: 'Grilled tilapia with sliced onion'
			}
		],
		visitTitle: 'Come and find us',
		visitLead: 'Walk in, order at the counter, eat well.'
	},
	menu: {
		title: 'The menu',
		lead: 'Cooked fresh through the day. When something runs out, it says so right here — no surprises at the counter.',
		sections: 'Menu sections',
		unavailableTitle: 'The board is down',
		unavailable: 'We can’t load the menu right now. The kitchen can still tell you what’s cooking:',
		allergies: 'Allergies? Ask us before you order.',
		sayTitle: 'How to say it',
		sayLead: 'Or just point. That works too.',
		words: [
			{ word: 'Kenkey', say: 'ken-kay', meaning: 'fermented corn dough, steamed in its husk' },
			{ word: 'Banku', say: 'ban-koo', meaning: 'its softer cousin, with cassava' },
			{ word: 'Waakye', say: 'waa-chay', meaning: 'rice and beans' },
			{ word: 'Shito', say: 'shee-toh', meaning: 'black pepper sauce with dried fish' },
			{ word: 'Kelewele', say: 'keh-leh-weh-leh', meaning: 'spiced fried plantain' },
			{ word: 'Sobolo', say: 'soh-boh-loh', meaning: 'hibiscus and ginger, ice cold' }
		]
	},
	about: {
		title: 'The house that\nkenkey built',
		p1: 'Lomnava is a small Ghanaian kitchen in Amsterdam-Zuidoost with one specialty above all: kenkey — corn dough fermented for days, wrapped and steamed until it has that deep, sour warmth you only get by doing it properly.',
		p2: 'Around it we cook the street classics: banku with grilled tilapia, waakye, jollof, red red, kelewele. Everything is made in-house, including a shito we could sell by the jar.',
		p3: 'Come hungry, come as you are. Lomnava is counter service, generous plates and food that tastes like someone’s home — because that is where the recipes come from.',
		imageAlt: 'Balls of kenkey in dried corn husk, stacked in a yellow basin',
		processTitle: 'From corn to kenkey',
		processLead: 'It takes days, and most of that is waiting.',
		process: [
			{ title: 'Soak', text: 'Dried corn sits in water until it softens.' },
			{ title: 'Mill', text: 'Ground wet, into a coarse dough.' },
			{ title: 'Ferment', text: 'Left alone for days. This is where the sourness comes from.' },
			{
				title: 'Cook half',
				text: 'Part of the dough is cooked, then worked back into the raw part.'
			},
			{ title: 'Wrap', text: 'Shaped into balls and twisted into corn husk.' },
			{ title: 'Steam', text: 'Into the pot until firm. Now it wants fish and pepper.' }
		],
		creditsTitle: 'Photo credits',
		creditsNote:
			'The food photos show the same dishes cooked and photographed by others, shared under open licences on Wikimedia Commons. We cropped them and adjusted the light.'
	},
	contact: {
		title: 'Contact & visit',
		lead: 'Questions, a big order, or just checking whether the tilapia is still on? Reach us the quick way.',
		call: 'Call us',
		whatsapp: 'WhatsApp us',
		email: 'Email us',
		visitTitle: 'Visit us'
	},
	footer: {
		findUs: 'Find us',
		hours: 'Opening hours',
		contact: 'Contact',
		closed: 'Closed',
		directions: 'Get directions',
		whatsapp: 'WhatsApp us'
	},
	notFound: {
		title: 'This plate is empty',
		text: 'The page you’re looking for isn’t on the menu.'
	},
	failed: {
		title: 'Something burned',
		text: 'That’s on us, not on you. Try again in a minute, or call the kitchen.'
	},
	days: {
		mon: 'Monday',
		tue: 'Tuesday',
		wed: 'Wednesday',
		thu: 'Thursday',
		fri: 'Friday',
		sat: 'Saturday',
		sun: 'Sunday'
	},
	seo: {
		imageAlt: 'Lomnava Kenkey House: a steaming pot of kenkey on a red background',
		home: {
			title: 'Lomnava Kenkey House — Ghanaian kitchen in Amsterdam',
			description:
				'Ga-style kenkey, grilled tilapia, jollof and Ghanaian street classics at Hogevecht 1, Amsterdam-Zuidoost. See what’s cooking today.'
		},
		menu: {
			title: 'Menu — Lomnava Kenkey House Amsterdam',
			description:
				'The full Lomnava menu: kenkey with fried fish & shito, banku with tilapia, waakye, jollof, kelewele, sobolo and more. Updated live, sold-out and all.'
		},
		about: {
			title: 'About — Lomnava Kenkey House Amsterdam',
			description:
				'A small Ghanaian kitchen in Amsterdam-Zuidoost, built around properly fermented Ga-style kenkey and home recipes.'
		},
		contact: {
			title: 'Contact & opening hours — Lomnava Kenkey House',
			description:
				'Find Lomnava Kenkey House at Hogevecht 1, Amsterdam. Opening hours, phone, WhatsApp and directions.'
		}
	}
};
