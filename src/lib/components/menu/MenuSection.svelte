<script lang="ts">
	import { type Locale } from '$lib/i18n';
	import type { MenuCategory } from '$lib/types';
	import Price from './Price.svelte';
	import SoldOutBadge from './SoldOutBadge.svelte';

	let { category, locale }: { category: MenuCategory; locale: Locale } = $props();

	const name = $derived(locale === 'nl' ? category.nameNl : category.nameEn);
</script>

<section aria-labelledby="cat-{category.slug}">
	<h2 id="cat-{category.slug}" class="font-display text-2xl text-clay">{name}</h2>

	<ul class="mt-2 divide-y divide-ink/10">
		{#each category.products as product (product.id)}
			{@const description = locale === 'nl' ? product.descriptionNl : product.descriptionEn}
			<li class="py-4">
				<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<h3 class="font-semibold {product.isAvailable ? 'text-ink' : 'text-muted'}">
						{product.name}
					</h3>
					{#if !product.isAvailable}
						<SoldOutBadge {locale} />
					{/if}
					<span class="ms-auto"><Price cents={product.priceCents} {locale} /></span>
				</div>
				<p class="mt-1 max-w-[65ch] text-sm text-muted">{description}</p>
			</li>
		{/each}
	</ul>
</section>
