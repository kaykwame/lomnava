<script lang="ts">
	import MenuSection from '$lib/components/menu/MenuSection.svelte';
	import RestaurantJsonLd from '$lib/components/site/RestaurantJsonLd.svelte';
	import Seo from '$lib/components/site/Seo.svelte';
	import { tablePaint } from '$lib/config/paint';
	import { links } from '$lib/config/site';
	import { getDict } from '$lib/i18n';
	import { lineWidth } from '$lib/sign';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
	const t = $derived(dict.menu);

	let bar = $state<HTMLElement>();
	let current = $state<string>();

	// Mark the category being read in the bar, and keep its link in view on phones.
	$effect(() => {
		const seen = new IntersectionObserver(
			(entries) => {
				const entry = entries.find((e) => e.isIntersecting);
				if (!entry || !bar) return;
				current = entry.target.id;
				const link = bar.querySelector<HTMLElement>(`[href="#${CSS.escape(current)}"]`);
				if (link) bar.scrollTo({ left: link.offsetLeft - 24 });
			},
			{ rootMargin: '-25% 0px -70% 0px' }
		);
		for (const category of data.menu ?? []) {
			const section = document.getElementById(`cat-${category.slug}`);
			if (section) seen.observe(section);
		}
		return () => seen.disconnect();
	});
</script>

<Seo
	locale={data.locale}
	path="/menu"
	title={dict.seo.menu.title}
	description={dict.seo.menu.description}
/>
<RestaurantJsonLd locale={data.locale} menu={data.menu ?? undefined} />

<div class="shell pt-6 pb-14 md:pt-8 md:pb-20">
	<div class="@container grid gap-8 md:gap-[3.5cqi]">
		<h1 class="sign-fit" style="--width: {lineWidth(t.title)}">{t.title}</h1>
		<div class="grid gap-x-12 gap-y-4 text-lg md:grid-cols-[7fr_5fr] lg:text-xl">
			<p class="max-w-[46ch] font-medium">{t.lead}</p>
			<p class="font-bold">{t.allergies}</p>
		</div>
	</div>
</div>

{#if data.menu}
	<nav aria-label={t.sections} data-paint="ink" class="sticky top-0 z-(--z-sticky)">
		<ul
			class="shell flex [scrollbar-width:none] gap-7 overflow-x-auto whitespace-nowrap motion-safe:scroll-smooth md:gap-10"
			bind:this={bar}
		>
			{#each data.menu as category (category.id)}
				<li>
					<a
						href="#cat-{category.slug}"
						aria-current={current === `cat-${category.slug}` ? 'true' : undefined}
						class="flex min-h-13 items-center font-bold decoration-[3px] underline-offset-8 hover:text-title aria-[current]:text-title aria-[current]:underline"
					>
						{data.locale === 'nl' ? category.nameNl : category.nameEn}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	{#each data.menu as category, i (category.id)}
		<MenuSection {category} locale={data.locale} paint={tablePaint(i)} />
	{/each}
{:else}
	<section data-paint="pepper" class="py-20 md:py-28">
		<div class="shell">
			<h2>{t.unavailableTitle}</h2>
			<p class="mt-8 max-w-[44ch] text-lg">{t.unavailable}</p>
			<div class="mt-9 flex flex-wrap gap-3">
				<a href={links.call} class="btn">{dict.contact.call}</a>
				<a href={links.whatsapp} rel="external noopener" class="btn btn-quiet">
					{dict.contact.whatsapp}
				</a>
			</div>
		</div>
	</section>
{/if}

<section data-paint="white" class="py-20 md:py-28">
	<div class="shell">
		<h2>{t.sayTitle}</h2>
		<p class="mt-7 text-lg">{t.sayLead}</p>

		<dl class="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
			{#each t.words as { word, say, meaning } (word)}
				<div>
					<dt>
						<span class="block sign text-sign-m">{word}</span>
						<span class="mt-4 block text-xl font-bold text-pepper">{say}</span>
					</dt>
					<dd class="mt-1">{meaning}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>
