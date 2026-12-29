<script lang="ts">
	import HoursList from '$lib/components/site/HoursList.svelte';
	import RestaurantJsonLd from '$lib/components/site/RestaurantJsonLd.svelte';
	import Seo from '$lib/components/site/Seo.svelte';
	import { houseNumber, links, site, streetName } from '$lib/config/site';
	import { getDict } from '$lib/i18n';
	import { lineWidth, wordWidth } from '$lib/sign';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
	const t = $derived(dict.contact);

	/** Side by side, so both headings take the size that fits the longest word of the two. */
	const width = $derived(wordWidth(`${t.visitTitle} ${dict.footer.hours}`));

	const channels = $derived([
		{ href: links.call, label: t.call, detail: site.phone },
		{ href: links.whatsapp, label: t.whatsapp, detail: null },
		{ href: links.email, label: t.email, detail: site.email }
	]);
</script>

<Seo
	locale={data.locale}
	path="/contact"
	title={dict.seo.contact.title}
	description={dict.seo.contact.description}
/>
<RestaurantJsonLd locale={data.locale} />

<div class="shell pt-6 pb-20 md:pt-8 md:pb-28">
	<div class="@container">
		<h1 class="sign-fit" style="--width: {lineWidth(t.title)}">{t.title}</h1>
		<p class="mt-8 max-w-[44ch] text-lg font-medium md:mt-[3.5cqi] lg:text-xl">{t.lead}</p>
	</div>

	<ul class="mt-12 border-t-2 border-white md:mt-16">
		{#each channels as channel (channel.href)}
			<li>
				<a
					href={channel.href}
					rel={channel.href.startsWith('https') ? 'external noopener' : undefined}
					class="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b-2 border-white px-1 py-7 hover:bg-white hover:text-enamel md:px-4 md:py-9"
				>
					<span class="sign text-sign-m">{channel.label}</span>
					{#if channel.detail}
						<span class="text-lg font-bold md:text-xl">{channel.detail}</span>
					{/if}
				</a>
			</li>
		{/each}
	</ul>
</div>

<section data-paint="corn" class="py-20 md:py-28">
	<div class="shell grid grid-cols-1 gap-16 md:grid-cols-2 lg:gap-24">
		<div class="@container">
			<h2 class="sign-fit" style="--width: {width}">{t.visitTitle}</h2>
			<address
				class="mt-10 flex flex-wrap items-stretch gap-3 text-[15cqi] leading-none not-italic"
			>
				<span class="street-sign sign shadow-lg">{streetName}</span>
				<span class="street-sign font-extrabold shadow-lg">{houseNumber}</span>
				<span class="w-full text-lg font-bold">{site.address.postalCode} {site.address.city}</span>
			</address>
			<a href={links.directions} rel="external noopener" class="mt-8 btn">
				{dict.footer.directions}
			</a>
		</div>

		<div class="@container">
			<h2 class="sign-fit" style="--width: {width}">{dict.footer.hours}</h2>
			<div class="mt-10"><HoursList locale={data.locale} view="status" /></div>
			<div class="mt-5 md:text-lg"><HoursList locale={data.locale} /></div>
		</div>
	</div>
</section>
