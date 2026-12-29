<script lang="ts">
	import type { Paint } from '$lib/config/paint';
	import { type Locale } from '$lib/i18n';
	import { wordWidth } from '$lib/sign';
	import type { MenuCategory } from '$lib/types';
	import DishCard from './DishCard.svelte';

	let { category, locale, paint }: { category: MenuCategory; locale: Locale; paint: Paint } =
		$props();

	const name = $derived(locale === 'nl' ? category.nameNl : category.nameEn);
</script>

<!-- scroll-mt-13 is the height of the category bar, so the paint starts right below it. -->
<section
	id="cat-{category.slug}"
	aria-labelledby="cat-{category.slug}-title"
	data-paint={paint}
	class="scroll-mt-13 overflow-x-clip py-16 md:py-24"
>
	<div class="shell grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] lg:gap-16">
		<div class="@container self-start lg:sticky lg:top-28">
			<h2 id="cat-{category.slug}-title" class="sign-fit" style="--width: {wordWidth(name)}">
				{name}
			</h2>
		</div>

		<ul class="grid gap-9 md:gap-12">
			{#each category.products as product (product.id)}
				<li><DishCard {product} {locale} layout="row" /></li>
			{/each}
		</ul>
	</div>
</section>
