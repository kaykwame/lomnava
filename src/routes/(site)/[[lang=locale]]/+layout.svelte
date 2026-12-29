<script lang="ts">
	import { page } from '$app/state';
	import Header from '$lib/components/site/Header.svelte';
	import Footer from '$lib/components/site/Footer.svelte';
	import { pagePaint, paints } from '$lib/config/paint';
	import { barePath, getDict } from '$lib/i18n';

	let { children, data } = $props();

	const dict = $derived(getDict(data.locale));
	const paint = $derived(pagePaint(barePath(page.url.pathname)));

	// The server stamps <html lang> on the first page (hooks.server.ts). Switching
	// language happens in the browser, so the attribute has to follow here.
	$effect(() => {
		document.documentElement.lang = data.locale;
	});
</script>

<svelte:head>
	<meta name="theme-color" content={paints[paint]} />
</svelte:head>

<div data-paint={paint} class="flex min-h-dvh flex-col">
	<a
		href="#main"
		class="absolute top-4 left-4 z-(--z-toast) btn -translate-y-24 focus-visible:translate-y-0"
	>
		{dict.skipToContent}
	</a>

	<Header locale={data.locale} />

	<main id="main" tabindex="-1" class="outline-none">
		{@render children()}
	</main>

	<Footer locale={data.locale} />
</div>
