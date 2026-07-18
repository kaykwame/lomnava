-- seed.sql — realistic sample menu with placeholder prices.
-- Safe to re-run: wipes and re-inserts both tables.
--
-- image_url is left null here; the owner's real photography (or curated stock)
-- can be attached per product later without touching code.

begin;

truncate table products, categories restart identity cascade;

insert into categories (slug, name_en, name_nl, sort_order) values
	('kenkey-corner',   'The kenkey corner', 'De kenkeyhoek',           1),
	('street-classics', 'Street classics',   'Straatklassiekers',       2),
	('sides-extras',    'Sides & extras',    'Bijgerechten & extra''s', 3),
	('drinks',          'Drinks',            'Dranken',                 4);

insert into products
	(category_id, slug, name, description_en, description_nl, price_cents, is_available, is_featured, sort_order)
values
	((select id from categories where slug = 'kenkey-corner'), 'kenkey-fried-fish-shito',
	 'Kenkey with fried fish & shito',
	 'Ga-style fermented corn kenkey with crisp-fried fish, fresh ground pepper and our dark, smoky shito.',
	 'Ga-kenkey van gefermenteerde maïs met krokant gebakken vis, versgemalen peper en onze donkere, rokerige shito.',
	 1250, true, true, 1),
	((select id from categories where slug = 'kenkey-corner'), 'kenkey-grilled-tilapia',
	 'Kenkey with grilled tilapia',
	 'Charcoal-grilled whole tilapia beside soft kenkey, with pepper sauce and sliced onion-tomato salad.',
	 'Hele tilapia van de houtskoolgrill naast zachte kenkey, met pepersaus en een salade van ui en tomaat.',
	 1550, true, false, 2),
	((select id from categories where slug = 'street-classics'), 'banku-tilapia',
	 'Banku with grilled tilapia',
	 'Smooth fermented corn-and-cassava banku with grilled tilapia, hot pepper and fresh tomato gravy.',
	 'Zachte banku van gefermenteerde maïs en cassave met gegrilde tilapia, hete peper en frisse tomatensaus.',
	 1500, true, true, 1),
	((select id from categories where slug = 'street-classics'), 'waakye',
	 'Waakye',
	 'Rice and beans slow-cooked with millet leaves, served with gari, spaghetti, boiled egg and shito.',
	 'Rijst en bonen, langzaam gegaard met gierstbladeren, geserveerd met gari, spaghetti, gekookt ei en shito.',
	 1100, true, false, 2),
	((select id from categories where slug = 'street-classics'), 'jollof-chicken',
	 'Jollof rice with chicken',
	 'Smoky party-style jollof rice with slow-roasted chicken and fried plantain on the side.',
	 'Rokerige jollofrijst zoals op een Ghanees feest, met langzaam geroosterde kip en gebakken bakbanaan.',
	 1200, true, true, 3),
	((select id from categories where slug = 'street-classics'), 'red-red',
	 'Red red',
	 'Black-eyed bean stew in palm oil with fried ripe plantain — hearty, sweet and smoky.',
	 'Stoofpot van zwarte-ogenbonen in palmolie met gebakken rijpe bakbanaan — stevig, zoet en rokerig.',
	 1050, true, false, 4),
	((select id from categories where slug = 'sides-extras'), 'kelewele',
	 'Kelewele',
	 'Ripe plantain cubes tossed in ginger, chilli and cloves, fried until caramelised.',
	 'Blokjes rijpe bakbanaan met gember, chili en kruidnagel, gefrituurd tot ze karamelliseren.',
	 550, true, false, 1),
	((select id from categories where slug = 'sides-extras'), 'extra-shito',
	 'Extra shito',
	 'A pot of our house shito — slow-fried pepper sauce with dried fish and shrimp.',
	 'Een potje van onze huisgemaakte shito — langzaam gebakken pepersaus met gedroogde vis en garnalen.',
	 150, true, false, 2),
	((select id from categories where slug = 'drinks'), 'sobolo',
	 'Sobolo',
	 'Chilled hibiscus drink brewed with ginger and pineapple peel.',
	 'Gekoelde hibiscusdrank, gebrouwen met gember en ananasschil.',
	 350, true, false, 1),
	((select id from categories where slug = 'drinks'), 'brukina',
	 'Brukina',
	 'Creamy millet-and-milk drink, served ice cold.',
	 'Romige drank van gierst en melk, ijskoud geserveerd.',
	 400, false, false, 2);

-- Curated stock photography (URL-verified) until the owner's photos arrive.
update products set image_url = 'https://images.unsplash.com/photo-1593252719532-53f183016149?auto=format&fit=crop&w=800&q=80'
	where slug = 'kenkey-fried-fish-shito';
update products set image_url = 'https://images.unsplash.com/photo-1718942899999-b3da4177ee2a?auto=format&fit=crop&w=800&q=80'
	where slug = 'banku-tilapia';
update products set image_url = 'https://images.unsplash.com/photo-1569058242252-623df46b5025?auto=format&fit=crop&w=800&q=80'
	where slug = 'jollof-chicken';

commit;
