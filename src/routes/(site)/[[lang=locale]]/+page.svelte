<script lang="ts">
	import ball360 from '$lib/assets/photos/ball-360.webp';
	import ball640 from '$lib/assets/photos/ball-640.webp';
	import fish360 from '$lib/assets/photos/fish-360.webp';
	import fish640 from '$lib/assets/photos/fish-640.webp';
	import parcels360 from '$lib/assets/photos/parcels-360.webp';
	import parcels640 from '$lib/assets/photos/parcels-640.webp';
	import pepper360 from '$lib/assets/photos/pepper-360.webp';
	import pepper640 from '$lib/assets/photos/pepper-640.webp';
	import pot640 from '$lib/assets/photos/pot-640.webp';
	import pot960 from '$lib/assets/photos/pot-960.webp';
	import pot1221 from '$lib/assets/photos/pot-1221.webp';
	import DishCard from '$lib/components/menu/DishCard.svelte';
	import HoursList from '$lib/components/site/HoursList.svelte';
	import RestaurantJsonLd from '$lib/components/site/RestaurantJsonLd.svelte';
	import Seo from '$lib/components/site/Seo.svelte';
	import { houseNumber, links, site, streetName } from '$lib/config/site';
	import { getDict, localeHref } from '$lib/i18n';
	import { lineWidth } from '$lib/sign';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
	const t = $derived(dict.home);

	/** One photo per step, 360 and 640 px wide, in the order of dict.home.eatSteps. */
	const stepPhotos = [
		[parcels360, parcels640],
		[ball360, ball640],
		[pepper360, pepper640],
		[fish360, fish640]
	];
</script>

<Seo
	locale={data.locale}
	path="/"
	title={dict.seo.home.title}
	description={dict.seo.home.description}
/>
<RestaurantJsonLd locale={data.locale} />

<section class="overflow-clip">
	<div class="shell">
		<div class="@container relative pt-6 md:pt-8">
			<!-- One line on a desktop. On a phone it breaks into two that each fill the screen. -->
			<h1
				class="relative z-10 text-[33.8cqi] md:sign-fit"
				style="--width: {lineWidth(t.heroTitle)}"
			>
				{t.heroTitle}
				<span class="mt-[0.34em] ml-[0.06em] block text-[10.5cqi] md:mt-[0.5em] md:text-[4.4cqi]">
					{t.heroPlace}
				</span>
			</h1>

			<div class="relative z-10 mt-7 grid gap-7 md:mt-[3cqi] md:w-[36cqi] md:pb-24 lg:pb-32">
				<p class="max-w-[38ch] text-lg font-medium lg:text-xl">{t.heroLead}</p>
				<HoursList locale={data.locale} view="status" />
				<!-- Phones have these two in the bar at the bottom of the screen. -->
				<div class="hidden flex-wrap gap-3 md:flex">
					<a href={localeHref(data.locale, '/menu')} class="btn">{t.seeMenu}</a>
					<a href={links.directions} rel="external noopener" class="btn btn-quiet">
						{t.directions}
					</a>
				</div>
			</div>

			<div
				class="-mx-[9cqi] mt-10 -mb-[34cqi] motion-stir md:absolute md:top-[15.4cqi] md:-right-[4cqi] md:m-0 md:w-[60cqi]"
			>
				<img
					src={pot960}
					srcset="{pot640} 640w, {pot960} 960w, {pot1221} 1221w"
					sizes="(min-width: 90rem) 50rem, (min-width: 48rem) 58vw, 112vw"
					alt={t.heroAlt}
					width="1221"
					height="1221"
					fetchpriority="high"
					class="plate w-full motion-pot"
				/>
			</div>
		</div>
	</div>
</section>

{#if data.featured?.length}
	<section data-paint="white" class="overflow-x-clip py-20 md:py-28">
		<div class="shell">
			<div class="grid items-end gap-6 md:grid-cols-[8fr_4fr]">
				<h2>{t.featuredTitle}</h2>
				<div>
					<p class="max-w-[36ch]">{t.featuredLead}</p>
					<a href={localeHref(data.locale, '/menu')} class="mt-2 inline-block py-1 link">
						{t.fullMenu}
					</a>
				</div>
			</div>

			<ul class="mt-14 grid gap-x-6 gap-y-16 sm:grid-cols-3 md:mt-20 lg:gap-x-12">
				{#each data.featured as product, i (product.id)}
					<li class="lg:nth-[3n+2]:mt-24" style="--from: {i % 2 ? '16%' : '-16%'}">
						<DishCard {product} locale={data.locale} />
					</li>
				{/each}
			</ul>
		</div>
	</section>
{/if}

<section data-paint="corn" class="overflow-x-clip py-20 md:py-28">
	<div class="shell">
		<div class="grid items-end gap-8 md:grid-cols-[8fr_4fr]">
			<h2 class="whitespace-pre-line">{t.eatTitle}</h2>
			<p class="max-w-[36ch] text-lg">{t.eatLead}</p>
		</div>

		<ol class="mt-14 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8">
			{#each t.eatSteps as step, i (step.title)}
				<li class="flex items-center gap-6 md:block">
					<div class="w-28 shrink-0 motion-serve md:w-full">
						<img
							src={stepPhotos[i][1]}
							srcset="{stepPhotos[i][0]} 360w, {stepPhotos[i][1]} 640w"
							sizes="(min-width: 90rem) 21rem, (min-width: 48rem) 22vw, 7.5rem"
							alt={step.alt}
							width="640"
							height="640"
							loading="lazy"
							class="plate w-full"
						/>
					</div>
					<div class="md:mt-8">
						<h3>{i + 1}. {step.title}</h3>
						<p class="mt-3 max-w-[30ch]">{step.text}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section data-paint="onion" class="py-20 md:py-28">
	<div class="shell grid grid-cols-1 items-center gap-14 md:grid-cols-2 lg:gap-24">
		<div class="@container">
			<h2>{t.visitTitle}</h2>
			<p class="mt-7 text-lg">{t.visitLead}</p>

			<!-- Street sign and house number, the way they hang on a Dutch wall. -->
			<address
				class="mt-10 flex flex-wrap items-stretch gap-3 text-[min(4.5rem,15cqi)] leading-none not-italic"
			>
				<span class="street-sign sign shadow-lg">{streetName}</span>
				<span class="street-sign font-extrabold shadow-lg">{houseNumber}</span>
				<span class="w-full text-lg font-bold">{site.address.postalCode} {site.address.city}</span>
			</address>
		</div>

		<div>
			<HoursList locale={data.locale} view="status" />
			<div class="mt-5 md:text-lg"><HoursList locale={data.locale} /></div>
			<div class="mt-9 flex flex-wrap gap-3">
				<a href={links.directions} rel="external noopener" class="btn">{t.directions}</a>
				<a href={links.whatsapp} rel="external noopener" class="btn btn-quiet">
					{dict.contact.whatsapp}
				</a>
			</div>
		</div>
	</div>
</section>
