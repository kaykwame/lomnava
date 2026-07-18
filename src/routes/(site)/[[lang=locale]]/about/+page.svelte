<script lang="ts">
	import Seo from '$lib/components/site/Seo.svelte';
	import { getDict } from '$lib/i18n';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
	const t = $derived(dict.about);

	// URL-verified market-stall photo; swapped for the owner's photo later.
	const stallImage =
		'https://images.unsplash.com/photo-1765584830351-b751c8937c75?auto=format&fit=crop&w=1000&q=80';
</script>

<Seo
	locale={data.locale}
	path="/about"
	title={dict.seo.about.title}
	description={dict.seo.about.description}
/>

<div class="mx-auto max-w-5xl px-4 py-12 sm:px-6">
	<div class="grid items-start gap-10 md:grid-cols-[1.1fr_1fr]">
		<div>
			<h1 class="text-4xl">{t.title}</h1>
			<p class="mt-6 max-w-[70ch]">{t.p1}</p>
			<p class="mt-4 max-w-[70ch]">{t.p2}</p>
			<p class="mt-4 max-w-[70ch]">{t.p3}</p>
		</div>
		<img
			src={stallImage}
			alt={t.imageAlt}
			width="1000"
			height="1250"
			loading="lazy"
			class="aspect-4/5 w-full rounded-2xl object-cover"
		/>
	</div>
</div>
