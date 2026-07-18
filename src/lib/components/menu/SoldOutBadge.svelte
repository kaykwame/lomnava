<script lang="ts">
	import { getDict, type Locale } from '$lib/i18n';

	let { locale }: { locale: Locale } = $props();

	const dict = $derived(getDict(locale));
</script>

<span
	class="inline-flex items-center rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-white"
>
	{dict.soldOut}
</span>
