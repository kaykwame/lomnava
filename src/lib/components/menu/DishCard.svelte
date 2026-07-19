<script lang="ts">
	import { type Locale } from '$lib/i18n';
	import type { Product } from '$lib/types';
	import Price from './Price.svelte';
	import SoldOutBadge from './SoldOutBadge.svelte';

	let { product, locale }: { product: Product; locale: Locale } = $props();

	const description = $derived(locale === 'nl' ? product.descriptionNl : product.descriptionEn);
</script>

<article class="group overflow-hidden rounded-2xl bg-surface">
	{#if product.imageUrl}
		<div class="relative aspect-4/3 overflow-hidden">
			<img
				src={product.imageUrl}
				alt={product.name}
				width="800"
				height="600"
				loading="lazy"
				class="h-full w-full object-cover transition-transform duration-300 ease-out-quart group-hover:scale-105 {product.isAvailable
					? ''
					: 'opacity-60 grayscale'}"
			/>
			{#if !product.isAvailable}
				<span class="absolute top-3 right-3"><SoldOutBadge {locale} /></span>
			{/if}
		</div>
	{/if}
	<div class="p-5">
		<div class="flex items-baseline justify-between gap-3">
			<h3 class="font-display text-lg">{product.name}</h3>
			<Price cents={product.priceCents} {locale} />
		</div>
		{#if !product.isAvailable && !product.imageUrl}
			<div class="mt-2"><SoldOutBadge {locale} /></div>
		{/if}
		<p class="mt-2 text-sm text-muted">{description}</p>
	</div>
</article>
