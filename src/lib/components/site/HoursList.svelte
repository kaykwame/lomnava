<script lang="ts">
	import { site } from '$lib/config/site';
	import { getDict, type Locale } from '$lib/i18n';

	let { locale }: { locale: Locale } = $props();

	const dict = $derived(getDict(locale));

	const lines = $derived(
		site.opening.map((w) => ({
			label:
				w.days.length > 1
					? `${dict.days[w.days[0]]} – ${dict.days[w.days[w.days.length - 1]]}`
					: dict.days[w.days[0]],
			time: `${w.open}–${w.close}`
		}))
	);
	const closedLine = $derived(site.closedDays.map((d) => dict.days[d]).join(', '));
</script>

<ul class="space-y-1">
	{#each lines as line (line.label)}
		<li>{line.label}: <span class="whitespace-nowrap">{line.time}</span></li>
	{/each}
	<li>{closedLine}: {dict.footer.closed.toLowerCase()}</li>
</ul>
