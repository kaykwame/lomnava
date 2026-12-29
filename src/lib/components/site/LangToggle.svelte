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
	class="btn min-h-11 btn-quiet px-4 py-1.5 text-[0.9375rem] whitespace-nowrap"
>
	{dict.otherLangName}
</a>
