<script lang="ts">
	import { site } from '$lib/config/site';
	import { localeHref, type Locale } from '$lib/i18n';

	let {
		locale,
		path,
		title,
		description,
		image = 'https://images.unsplash.com/photo-1783408356251-f4953f943bb2?auto=format&fit=crop&w=1200&q=80'
	}: {
		locale: Locale;
		/** Locale-less path of this page, e.g. '/' or '/menu'. */
		path: string;
		title: string;
		description: string;
		image?: string;
	} = $props();

	const canonical = $derived(site.url + localeHref(locale, path));
	const enUrl = $derived(site.url + localeHref('en', path));
	const nlUrl = $derived(site.url + localeHref('nl', path));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" hreflang="en" href={enUrl} />
	<link rel="alternate" hreflang="nl" href={nlUrl} />
	<link rel="alternate" hreflang="x-default" href={enUrl} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content={locale === 'nl' ? 'nl_NL' : 'en_US'} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
