<script lang="ts">
	import Header from '$lib/components/site/Header.svelte';
	import Footer from '$lib/components/site/Footer.svelte';
	import { getDict } from '$lib/i18n';

	let { children, data } = $props();

	const dict = $derived(getDict(data.locale));
</script>

<a
	href="#main"
	class="absolute top-4 left-4 z-20 -translate-y-24 rounded bg-clay px-4 py-2 font-semibold text-white transition-transform focus-visible:translate-y-0"
>
	{dict.skipToContent}
</a>

<Header locale={data.locale} />

<main id="main">
	{@render children()}
</main>

<Footer locale={data.locale} />
