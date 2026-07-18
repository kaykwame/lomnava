<script lang="ts">
	import { site, type Day } from '$lib/config/site';

	const dayMap: Record<Day, string> = {
		mon: 'Monday',
		tue: 'Tuesday',
		wed: 'Wednesday',
		thu: 'Thursday',
		fri: 'Friday',
		sat: 'Saturday',
		sun: 'Sunday'
	};

	const data = {
		'@context': 'https://schema.org',
		'@type': 'Restaurant',
		name: site.name,
		servesCuisine: 'Ghanaian',
		url: site.url,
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
		openingHoursSpecification: site.opening.map((w) => ({
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: w.days.map((d) => dayMap[d]),
			opens: w.open,
			closes: w.close
		})),
		hasMenu: `${site.url}/menu`
	};

	const json = JSON.stringify(data);
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON.stringify output, no user input -->
	{@html `<${'script'} type="application/ld+json">${json}</${'script'}>`}
</svelte:head>
