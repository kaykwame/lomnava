<script lang="ts">
	import { site } from '$lib/config/site';
	import { getDict, localeHref, type Locale } from '$lib/i18n';

	let {
		locale,
		path,
		title,
		description
	}: {
		locale: Locale;
		/** Locale-less path of this page, e.g. '/' or '/menu'. */
		path: string;
		title: string;
		description: string;
	} = $props();

	/** 1200×630, in static/. Link previews need an absolute URL. */
	const image = `${site.url}/og.jpg`;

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
	<meta property="og:locale:alternate" content={locale === 'nl' ? 'en_US' : 'nl_NL'} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={getDict(locale).seo.imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
