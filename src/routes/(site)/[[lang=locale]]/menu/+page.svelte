<script lang="ts">
	import MenuSection from '$lib/components/menu/MenuSection.svelte';
	import Seo from '$lib/components/site/Seo.svelte';
	import { getDict } from '$lib/i18n';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
</script>

<Seo
	locale={data.locale}
	path="/menu"
	title={dict.seo.menu.title}
	description={dict.seo.menu.description}
/>

<div class="mx-auto max-w-3xl px-4 py-12 sm:px-6">
	<h1 class="text-4xl">{dict.menu.title}</h1>
	<p class="mt-3 max-w-prose text-muted">{dict.menu.lead}</p>

	<div class="mt-10 space-y-12">
		{#each data.menu.filter((c) => c.products.length > 0) as category, i (category.id)}
			<div class="motion-rise" style="--i: {i}">
				<MenuSection {category} locale={data.locale} />
			</div>
		{/each}
	</div>
</div>
