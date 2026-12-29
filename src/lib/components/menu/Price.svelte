<script lang="ts">
	import { intlTag, type Locale } from '$lib/i18n';

	let { cents, locale }: { cents: number; locale: Locale } = $props();

	const formatted = $derived(
		new Intl.NumberFormat(intlTag(locale), {
			style: 'currency',
			currency: 'EUR'
		}).format(cents / 100)
	);
</script>

<data value={cents / 100} class="text-xl font-extrabold whitespace-nowrap tabular-nums">
	{formatted}
</data>
