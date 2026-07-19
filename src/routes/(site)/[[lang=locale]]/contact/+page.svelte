<script lang="ts">
	import HoursList from '$lib/components/site/HoursList.svelte';
	import Seo from '$lib/components/site/Seo.svelte';
	import { site } from '$lib/config/site';
	import { getDict } from '$lib/i18n';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
	const t = $derived(dict.contact);

	const channels = $derived([
		{ href: `tel:${site.phone.replaceAll(' ', '')}`, label: t.call, detail: site.phone },
		{ href: `https://wa.me/${site.whatsapp}`, label: t.whatsapp, detail: null },
		{ href: `mailto:${site.email}`, label: t.email, detail: site.email }
	]);
</script>

<Seo
	locale={data.locale}
	path="/contact"
	title={dict.seo.contact.title}
	description={dict.seo.contact.description}
/>

<div class="mx-auto max-w-5xl px-4 py-12 sm:px-6">
	<h1 class="text-4xl">{t.title}</h1>
	<p class="mt-3 max-w-prose text-muted">{t.lead}</p>

	<div class="mt-10 grid gap-10 md:grid-cols-2">
		<div>
			<h2 class="text-2xl">{dict.footer.contact}</h2>
			<ul class="mt-4 space-y-3">
				{#each channels as channel (channel.href)}
					<li>
						<a
							href={channel.href}
							rel={channel.href.startsWith('https') ? 'external noopener' : undefined}
							class="flex flex-wrap items-baseline gap-x-3 rounded-xl bg-surface px-5 py-4 font-semibold hover:bg-clay hover:text-white active:scale-98"
						>
							{channel.label}
							{#if channel.detail}
								<span class="font-normal opacity-75">{channel.detail}</span>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<div>
			<h2 class="text-2xl">{t.visitTitle}</h2>
			<address class="mt-4 not-italic">
				{site.address.street}<br />
				{site.address.postalCode}
				{site.address.city}
			</address>
			<a
				href={site.mapsUrl}
				rel="external noopener"
				class="mt-4 inline-block rounded-full bg-clay px-5 py-2.5 font-semibold text-white hover:bg-clay-deep active:scale-98"
			>
				{dict.footer.directions}
			</a>

			<h2 class="mt-10 text-2xl">{dict.footer.hours}</h2>
			<div class="mt-4"><HoursList locale={data.locale} /></div>
		</div>
	</div>
</div>
