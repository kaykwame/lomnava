<script lang="ts">
	import { localeHref, type Locale } from '$lib/i18n';
	import type { Product } from '$lib/types';
	import Price from './Price.svelte';
	import SoldOutBadge from './SoldOutBadge.svelte';

	let {
		product,
		locale,
		layout = 'card'
	}: {
		product: Product;
		locale: Locale;
		/** 'card' is a big plate that links to the menu, 'row' is the dish's line on the menu. */
		layout?: 'card' | 'row';
	} = $props();

	const description = $derived(locale === 'nl' ? product.descriptionNl : product.descriptionEn);
	const row = $derived(layout === 'row');

	// Photos in static/dishes come in two sizes (see DESIGN.md); other URLs are used as they are.
	const srcset = $derived(
		product.imageUrl?.startsWith('/dishes/')
			? `${product.imageUrl.replace('.webp', '-400.webp')} 400w, ${product.imageUrl} 800w`
			: undefined
	);
</script>

<article
	id={row ? product.slug : undefined}
	class="group relative {row ? 'flex items-center gap-5 md:gap-9' : ''}"
>
	<!-- data-plate: a clicked plate travels to its place on the menu (routes/+layout.svelte). -->
	{#if !product.isAvailable}
		<div
			data-plate={product.slug}
			class="grid plate shrink-0 place-items-center plate-empty {row ? 'w-24 md:w-44' : 'w-full'}"
		>
			<SoldOutBadge {locale} />
		</div>
	{:else if product.imageUrl}
		<div class="shrink-0 motion-serve {row ? 'w-24 md:w-44' : 'w-full'}">
			<img
				data-plate={product.slug}
				src={product.imageUrl}
				{srcset}
				sizes={row
					? '(min-width: 48rem) 12rem, 6.5rem'
					: '(min-width: 90rem) 27rem, (min-width: 40rem) 30vw, 92vw'}
				alt={product.name}
				width="800"
				height="800"
				loading="lazy"
				class="plate w-full transition-[rotate] duration-700 ease-out-expo group-hover:rotate-12"
			/>
		</div>
	{/if}

	<div class="min-w-0 flex-1 {row ? '' : 'mt-7'}">
		<div
			class="flex flex-col gap-x-6 gap-y-2.5 {row
				? 'md:flex-row md:items-baseline md:justify-between'
				: ''}"
		>
			<h3>
				{#if row}
					{product.name}
				{:else}
					<a
						href="{localeHref(locale, '/menu')}#{product.slug}"
						class="after:absolute after:inset-0"
					>
						{product.name}
					</a>
				{/if}
			</h3>
			<Price cents={product.priceCents} {locale} />
		</div>
		<p class="mt-3 max-w-[52ch]">{description}</p>
	</div>
</article>
