import type { Dict } from './index.ts';

export const nl: Dict = {
	langName: 'Nederlands',
	otherLangName: 'English',
	skipToContent: 'Naar de inhoud',
	openMenu: 'Menu openen',
	closeMenu: 'Menu sluiten',
	nav: {
		label: 'Hoofdmenu',
		home: 'Home',
		menu: 'Menukaart',
		about: 'Over ons',
		contact: 'Contact'
	},
	quick: {
		label: 'Snel regelen',
		directions: 'Route',
		call: 'Bellen',
		whatsapp: 'WhatsApp'
	},
	tagline: 'Ghanese keuken in Amsterdam-Zuidoost',
	soldOut: 'Uitverkocht',
	status: {
		open: (closes) => `Open tot ${closes}`,
		opensToday: (opens) => `Nog dicht, open vanaf ${opens}`,
		opensTomorrow: (opens) => `Gesloten, morgen open vanaf ${opens}`,
		opensLater: (day, opens) => `Gesloten, ${day} open vanaf ${opens}`,
		closed: 'Voorlopig gesloten',
		today: 'vandaag'
	},
	home: {
		heroTitle: 'Echte kenkey',
		heroPlace: 'in Amsterdam-Zuidoost',
		heroLead:
			'Ga-kenkey, tilapia van de houtskoolgrill en Ghanese straatklassiekers — langzaam gegaard, stevig gekruid, geserveerd zoals thuis.',
		heroAlt: 'Dampende pan vol ballen Ga-kenkey, elk in maïsblad gedraaid',
		seeMenu: 'Bekijk de menukaart',
		directions: 'Routebeschrijving',
		featuredTitle: 'Vandaag uit de keuken',
		featuredLead: 'De borden waar we om bekendstaan. De volledige kaart beweegt mee met de markt.',
		fullMenu: 'Bekijk de volledige kaart',
		eatTitle: 'Eerste keer?\nEet met je handen',
		eatLead:
			'Kenkey is een bal van gefermenteerd maïsdeeg, gestoomd in het blad. Een beetje zuur, lekker vullend en gemaakt om te dippen.',
		eatSteps: [
			{
				title: 'Uitpakken',
				text: 'Vouw het maïsblad open. Dat is de verpakking, niet het eten.',
				alt: 'Ballen kenkey, gewikkeld in gedroogd maïsblad'
			},
			{
				title: 'Plukken',
				text: 'Breek met je rechterhand een stukje af en rol het tussen je vingers.',
				alt: 'Uitgepakte bal kenkey'
			},
			{
				title: 'Dippen',
				text: 'Eerst in de verse rode peper, dan in de zwarte shito.',
				alt: 'Versgemalen rode peper in een zwarte kom van klei'
			},
			{
				title: 'Vis erbij',
				text: 'Bij elke hap een stukje vis. Ga door tot het bord leeg is.',
				alt: 'Gegrilde tilapia met gesneden ui'
			}
		],
		visitTitle: 'Kom langs',
		visitLead: 'Loop binnen, bestel aan de balie, eet goed.'
	},
	menu: {
		title: 'De menukaart',
		lead: 'De hele dag vers bereid. Is iets op, dan zie je dat hier meteen — geen verrassingen aan de balie.',
		sections: 'Onderdelen van de kaart',
		unavailableTitle: 'De kaart hangt even niet',
		unavailable:
			'We kunnen de menukaart nu niet laden. De keuken vertelt je wel wat er op het vuur staat:',
		allergies: 'Allergieën? Vraag het ons voordat je bestelt.',
		sayTitle: 'Zo spreek je het uit',
		sayLead: 'Of wijs gewoon aan. Dat werkt ook.',
		words: [
			{ word: 'Kenkey', say: 'ken-kee', meaning: 'gefermenteerd maïsdeeg, gestoomd in het blad' },
			{ word: 'Banku', say: 'ban-koe', meaning: 'het zachtere neefje, met cassave' },
			{ word: 'Waakye', say: 'waa-tsjee', meaning: 'rijst met bonen' },
			{ word: 'Shito', say: 'sjie-too', meaning: 'zwarte pepersaus met gedroogde vis' },
			{ word: 'Kelewele', say: 'kè-lè-wè-lè', meaning: 'gekruide gebakken bakbanaan' },
			{ word: 'Sobolo', say: 'soo-boo-loo', meaning: 'hibiscus met gember, ijskoud' }
		]
	},
	about: {
		title: 'Het huis dat\nkenkey bouwde',
		p1: 'Lomnava is een kleine Ghanese keuken in Amsterdam-Zuidoost met één specialiteit boven alles: kenkey — maïsdeeg dat dagenlang fermenteert en dan gewikkeld en gestoomd wordt tot die diepe, zurige warmte die je alleen krijgt als je het echt goed doet.',
		p2: 'Daaromheen koken we de straatklassiekers: banku met gegrilde tilapia, waakye, jollof, red red, kelewele. Alles maken we zelf, inclusief een shito die we zo per pot zouden kunnen verkopen.',
		p3: 'Kom hongerig, kom zoals je bent. Lomnava is bestellen aan de balie, gulle borden en eten dat smaakt naar iemands thuis — want daar komen de recepten vandaan.',
		imageAlt: 'Ballen kenkey in gedroogd maïsblad, opgestapeld in een gele teil',
		processTitle: 'Van maïs tot kenkey',
		processLead: 'Het duurt dagen, en het meeste daarvan is wachten.',
		process: [
			{ title: 'Weken', text: 'Gedroogde maïs ligt in water tot hij zacht is.' },
			{ title: 'Malen', text: 'Nat gemalen, tot een grof deeg.' },
			{ title: 'Fermenteren', text: 'Dagenlang met rust gelaten. Hier komt het zuur vandaan.' },
			{
				title: 'Half koken',
				text: 'Een deel van het deeg wordt gekookt en weer door het rauwe deel gewerkt.'
			},
			{ title: 'Wikkelen', text: 'Tot ballen gevormd en in maïsblad gedraaid.' },
			{ title: 'Stomen', text: 'De pan in tot hij stevig is. Nu nog vis en peper.' }
		],
		creditsTitle: 'Fotoverantwoording',
		creditsNote:
			'Op de foto’s staan dezelfde gerechten, gekookt en gefotografeerd door anderen en onder een open licentie gedeeld op Wikimedia Commons. We hebben ze bijgesneden en het licht aangepast.'
	},
	contact: {
		title: 'Contact & bezoek',
		lead: 'Een vraag, een grote bestelling, of even checken of er nog tilapia is? Bereik ons via de snelle weg.',
		call: 'Bel ons',
		whatsapp: 'Stuur een WhatsApp',
		email: 'Mail ons',
		visitTitle: 'Bezoek ons'
	},
	footer: {
		findUs: 'Hier zit je goed',
		hours: 'Openingstijden',
		contact: 'Contact',
		closed: 'Gesloten',
		directions: 'Routebeschrijving',
		whatsapp: 'Stuur een WhatsApp'
	},
	notFound: {
		title: 'Dit bord is leeg',
		text: 'De pagina die je zoekt staat niet op de kaart.'
	},
	failed: {
		title: 'Er is iets aangebrand',
		text: 'Dat ligt aan ons, niet aan jou. Probeer het zo nog eens, of bel de keuken.'
	},
	days: {
		mon: 'Maandag',
		tue: 'Dinsdag',
		wed: 'Woensdag',
		thu: 'Donderdag',
		fri: 'Vrijdag',
		sat: 'Zaterdag',
		sun: 'Zondag'
	},
	seo: {
		imageAlt: 'Lomnava Kenkey House: een dampende pan kenkey op een rode achtergrond',
		home: {
			title: 'Lomnava Kenkey House — Ghanese keuken in Amsterdam',
			description:
				'Ga-kenkey, gegrilde tilapia, jollof en Ghanese straatklassiekers op Hogevecht 1, Amsterdam-Zuidoost. Bekijk wat er vandaag op het vuur staat.'
		},
		menu: {
			title: 'Menukaart — Lomnava Kenkey House Amsterdam',
			description:
				'De volledige kaart van Lomnava: kenkey met gebakken vis & shito, banku met tilapia, waakye, jollof, kelewele, sobolo en meer. Live bijgewerkt, inclusief wat uitverkocht is.'
		},
		about: {
			title: 'Over ons — Lomnava Kenkey House Amsterdam',
			description:
				'Een kleine Ghanese keuken in Amsterdam-Zuidoost, gebouwd rond goed gefermenteerde Ga-kenkey en familierecepten.'
		},
		contact: {
			title: 'Contact & openingstijden — Lomnava Kenkey House',
			description:
				'Vind Lomnava Kenkey House op Hogevecht 1, Amsterdam. Openingstijden, telefoon, WhatsApp en route.'
		}
	}
};
