<script lang="ts">
	import { getDict, type Locale } from '$lib/i18n';

	let { locale }: { locale: Locale } = $props();

	const dict = $derived(getDict(locale));
</script>

<!-- A stamp across the empty plate, so it has its own white ground on every paint. -->
<span
	class="-rotate-12 rounded-sm bg-white px-2 py-1.5 sign text-[1.05rem] whitespace-nowrap text-pepper-deep ring-2 ring-pepper-deep md:text-2xl"
>
	{dict.soldOut}
</span>
