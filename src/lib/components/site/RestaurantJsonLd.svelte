<script lang="ts">
	import { site, type Day } from '$lib/config/site';
	import { getDict, localeHref, type Locale } from '$lib/i18n';
	import type { MenuCategory } from '$lib/types';

	let {
		locale,
		menu
	}: {
		locale: Locale;
		/** Pass the menu to describe every dish, with its price and whether it's sold out. */
		menu?: MenuCategory[];
	} = $props();

	const dayMap: Record<Day, string> = {
		mon: 'Monday',
		tue: 'Tuesday',
		wed: 'Wednesday',
		thu: 'Thursday',
		fri: 'Friday',
		sat: 'Saturday',
		sun: 'Sunday'
	};

	const menuUrl = $derived(site.url + localeHref(locale, '/menu'));

	const data = $derived({
		'@context': 'https://schema.org',
		'@type': 'Restaurant',
		'@id': `${site.url}/#restaurant`,
		name: site.name,
		servesCuisine: 'Ghanaian',
		url: site.url,
		image: `${site.url}/og.jpg`,
		telephone: site.phone,
		email: site.email,
		priceRange: '€',
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.address.street,
			postalCode: site.address.postalCode,
			addressLocality: site.address.city,
			addressCountry: site.address.country
		},
		hasMap: site.mapsUrl,
		openingHoursSpecification: site.opening.map((w) => ({
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: w.days.map((d) => dayMap[d]),
			opens: w.open,
			closes: w.close
		})),
		specialOpeningHoursSpecification: site.closedDates.length
			? site.closedDates.map((date) => ({
					'@type': 'OpeningHoursSpecification',
					validFrom: date,
					validThrough: date,
					opens: '00:00',
					closes: '00:00'
				}))
			: undefined,
		hasMenu: menu
			? {
					'@type': 'Menu',
					name: getDict(locale).menu.title,
					url: menuUrl,
					inLanguage: locale,
					hasMenuSection: menu.map((category) => ({
						'@type': 'MenuSection',
						name: locale === 'nl' ? category.nameNl : category.nameEn,
						hasMenuItem: category.products.map((product) => ({
							'@type': 'MenuItem',
							name: product.name,
							description: locale === 'nl' ? product.descriptionNl : product.descriptionEn,
							offers: {
								'@type': 'Offer',
								price: (product.priceCents / 100).toFixed(2),
								priceCurrency: 'EUR',
								availability: `https://schema.org/${product.isAvailable ? 'InStock' : 'SoldOut'}`
							}
						}))
					}))
				}
			: menuUrl
	});

	// Dish names and descriptions come from the database. A closing script tag in one of
	// them would end this block early; without a literal "<" in the JSON it can't.
	const json = $derived(JSON.stringify(data).replaceAll('<', '\\u003c'));
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON with every "<" escaped above -->
	{@html `<${'script'} type="application/ld+json">${json}</${'script'}>`}
</svelte:head>
