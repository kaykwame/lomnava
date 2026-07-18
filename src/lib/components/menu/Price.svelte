<script lang="ts">
	import type { Locale } from '$lib/i18n';

	let { cents, locale }: { cents: number; locale: Locale } = $props();

	const formatted = $derived(
		new Intl.NumberFormat(locale === 'nl' ? 'nl-NL' : 'en-NL', {
			style: 'currency',
			currency: 'EUR'
		}).format(cents / 100)
	);
</script>

<data value={cents / 100} class="font-semibold whitespace-nowrap tabular-nums">{formatted}</data>
