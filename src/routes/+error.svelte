<script lang="ts">
	import { page } from '$app/state';
	import Footer from '$lib/components/site/Footer.svelte';
	import Header from '$lib/components/site/Header.svelte';
	import { paints } from '$lib/config/paint';
	import { links } from '$lib/config/site';
	import { getDict, localeHref, pathLocale } from '$lib/i18n';

	// Errors render outside the (site) layout, so this page brings its own shell.
	const locale = $derived(pathLocale(page.url.pathname));
	const dict = $derived(getDict(locale));
	const missing = $derived(page.status === 404);
	const t = $derived(missing ? dict.notFound : dict.failed);
</script>

<svelte:head>
	<title>{t.title}</title>
	<meta name="robots" content="noindex" />
	<meta name="theme-color" content={paints.onion} />
</svelte:head>

<div data-paint="onion" class="flex min-h-dvh flex-col">
	<Header {locale} />

	<main
		id="main"
		class="@container shell grid items-center gap-12 pt-10 pb-24 md:grid-cols-[7fr_5fr] md:pt-20 md:pb-36"
	>
		<div>
			<h1 class="text-[17cqi] md:text-[9.5cqi]">{t.title}</h1>
			<p class="mt-8 max-w-[34ch] text-xl md:mt-10">{t.text}</p>
			<div class="mt-9 flex flex-wrap gap-3">
				<a href={localeHref(locale, '/menu')} class="btn">{dict.home.seeMenu}</a>
				{#if missing}
					<a href={localeHref(locale, '/')} class="btn btn-quiet">{dict.nav.home}</a>
				{:else}
					<a href={links.call} class="btn btn-quiet">{dict.contact.call}</a>
				{/if}
			</div>
		</div>
		<div class="plate w-4/5 justify-self-center plate-empty md:w-full" aria-hidden="true"></div>
	</main>

	<Footer {locale} />
</div>
