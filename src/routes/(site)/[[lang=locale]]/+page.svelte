<script lang="ts">
	import DishCard from '$lib/components/menu/DishCard.svelte';
	import HoursList from '$lib/components/site/HoursList.svelte';
	import RestaurantJsonLd from '$lib/components/site/RestaurantJsonLd.svelte';
	import Seo from '$lib/components/site/Seo.svelte';
	import { site } from '$lib/config/site';
	import { getDict, localeHref } from '$lib/i18n';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
	const t = $derived(dict.home);

	// URL-verified (see DESIGN.md imagery rules); swapped for the owner's photo later.
	const heroBase =
		'https://images.unsplash.com/photo-1783408356251-f4953f943bb2?auto=format&fit=crop&q=80';
</script>

<Seo
	locale={data.locale}
	path="/"
	title={dict.seo.home.title}
	description={dict.seo.home.description}
/>
<RestaurantJsonLd />

<section class="relative isolate overflow-hidden bg-clay-deep text-white">
	<img
		src="{heroBase}&w=1600"
		srcset="{heroBase}&w=800 800w, {heroBase}&w=1200 1200w, {heroBase}&w=1920 1920w"
		sizes="100vw"
		alt={t.heroAlt}
		width="1600"
		height="1067"
		fetchpriority="high"
		class="absolute inset-0 -z-10 h-full w-full motion-hero-img object-cover"
	/>
	<div
		class="absolute inset-0 -z-10 bg-linear-to-r from-clay-deep via-clay-deep/80 to-clay-deep/25"
	></div>

	<div class="mx-auto max-w-5xl px-4 py-28 sm:px-6 sm:py-36">
		<h1 class="max-w-2xl motion-rise text-4xl sm:text-6xl">{t.heroTitle}</h1>
		<p class="mt-6 max-w-xl motion-rise text-lg text-white/90" style="--i: 1">{t.heroLead}</p>
		<div class="mt-9 flex motion-rise flex-wrap gap-3" style="--i: 2">
			<a
				href={localeHref(data.locale, '/menu')}
				class="rounded-full bg-maize px-6 py-3 font-semibold text-ink hover:bg-white active:scale-98"
			>
				{t.seeMenu}
			</a>
			<a
				href={site.mapsUrl}
				rel="external noopener"
				class="rounded-full border-2 border-white/80 px-6 py-3 font-semibold text-white hover:bg-white/10 active:scale-98"
			>
				{t.directions}
			</a>
		</div>
	</div>
</section>

<section class="mx-auto max-w-5xl px-4 py-16 sm:px-6">
	<div class="flex flex-wrap items-baseline justify-between gap-3">
		<h2 class="text-3xl">{t.featuredTitle}</h2>
		<a
			href={localeHref(data.locale, '/menu')}
			class="font-medium text-clay underline underline-offset-4 hover:text-clay-deep"
		>
			{t.fullMenu}
		</a>
	</div>
	<p class="mt-2 max-w-prose text-muted">{t.featuredLead}</p>

	<div class="mt-8 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
		{#each data.featured as product, i (product.id)}
			<div class="motion-rise" style="--i: {i}">
				<DishCard {product} locale={data.locale} />
			</div>
		{/each}
	</div>
</section>

<section class="bg-surface">
	<div class="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
		<div>
			<h2 class="text-3xl">{t.visitTitle}</h2>
			<p class="mt-2 text-muted">{t.visitLead}</p>
			<address class="mt-5 not-italic">
				{site.address.street}<br />
				{site.address.postalCode}
				{site.address.city}
			</address>
			<a
				href={site.mapsUrl}
				rel="external noopener"
				class="mt-4 inline-block rounded-full bg-clay px-5 py-2.5 font-semibold text-white hover:bg-clay-deep active:scale-98"
			>
				{t.directions}
			</a>
		</div>
		<div>
			<h2 class="text-3xl">{dict.footer.hours}</h2>
			<div class="mt-5"><HoursList locale={data.locale} /></div>
		</div>
	</div>
</section>
