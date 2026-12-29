-- 0002_dish_photos.sql — a photo of the right dish for every dish
--
-- The first seed linked to three stock photos on unsplash.com that showed other
-- food, and left the rest without one. This points those rows at the site's own
-- photos in static/dishes/. A photo set by the owner is left alone, and running
-- this twice changes nothing.

update products
set image_url = '/dishes/' || slug || '.webp'
where slug in (
		'kenkey-fried-fish-shito', 'kenkey-grilled-tilapia', 'banku-tilapia', 'waakye',
		'jollof-chicken', 'red-red', 'kelewele', 'extra-shito', 'sobolo', 'brukina'
	)
	and (
		image_url is null
		or image_url in (
			'https://images.unsplash.com/photo-1593252719532-53f183016149?auto=format&fit=crop&w=800&q=80',
			'https://images.unsplash.com/photo-1718942899999-b3da4177ee2a?auto=format&fit=crop&w=800&q=80',
			'https://images.unsplash.com/photo-1569058242252-623df46b5025?auto=format&fit=crop&w=800&q=80'
		)
	);
