<script lang="ts">
	import { page } from '$app/state';
	import { alternateHref, getDict, type Locale } from '$lib/i18n';

	let { locale }: { locale: Locale } = $props();

	const dict = $derived(getDict(locale));
	const other = $derived(locale === 'en' ? 'nl' : 'en');
	const href = $derived(alternateHref(locale, page.url.pathname));
</script>

<a
	{href}
	lang={other}
	hreflang={other}
	class="rounded-full border border-ink/20 px-3 py-1 text-sm font-medium text-muted hover:border-clay hover:text-clay"
>
	{dict.otherLangName}
</a>
