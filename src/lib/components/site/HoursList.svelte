<script lang="ts">
	import { site, type Day } from '$lib/config/site';
	import { announcedClosures, openStatus, type Closure } from '$lib/hours';
	import { getDict, intlTag, type Locale } from '$lib/i18n';

	let {
		locale,
		view = 'week'
	}: {
		locale: Locale;
		/**
		 * 'week' lists the opening hours, with closing days on top from a week ahead.
		 * 'status' is the one-liner: "Open until 20:00".
		 */
		view?: 'week' | 'status';
	} = $props();

	// Rendered on the server, then kept honest while the page stays open.
	let now = $state.raw(new Date());

	$effect(() => {
		const tick = setInterval(() => (now = new Date()), 30_000);
		return () => clearInterval(tick);
	});

	const dict = $derived(getDict(locale));
	const status = $derived(openStatus(now));

	const statusText = $derived.by(() => {
		const t = dict.status;
		if (!status.at) return t.closed;
		if (status.open) return t.open(status.at);
		if (status.inDays === 0) return t.opensToday(status.at);
		if (status.inDays === 1) return t.opensTomorrow(status.at);
		// A weekday is only clear within the week; after that, name the date.
		return t.opensLater(nameDay(status.date, status.inDays < 7 ? 'weekday' : 'date'), status.at);
	});

	const lines = $derived([
		...announcedClosures(now).map((closure) => ({
			label: nameClosure(closure),
			time: dict.footer.closed,
			today: closure.today
		})),
		...site.opening.map((w) => ({
			label:
				w.days.length > 1
					? `${dict.days[w.days[0]]} – ${dict.days[w.days[w.days.length - 1]]}`
					: dict.days[w.days[0]],
			time: `${w.open} – ${w.close}`,
			today: isUsualToday(w.days)
		})),
		{
			label: site.closedDays.map((d) => dict.days[d]).join(', '),
			time: dict.footer.closed,
			today: isUsualToday(site.closedDays)
		}
	]);

	/** The usual hours don't apply on a closing day, which has a line of its own. */
	function isUsualToday(days: readonly Day[]) {
		return days.includes(status.today) && !status.closedToday;
	}

	/** "Friday" or "1 January". */
	function nameDay(date: Date, by: 'weekday' | 'date') {
		return new Intl.DateTimeFormat(intlTag(locale), {
			timeZone: 'UTC',
			...(by === 'weekday' ? { weekday: 'long' } : { day: 'numeric', month: 'long' })
		}).format(date);
	}

	/** "Friday 1 January" or "1 August – 14 August". */
	function nameClosure({ from, to, weekday }: Closure) {
		const first = nameDay(from, 'date');
		return +from === +to ? `${dict.days[weekday]} ${first}` : `${first} – ${nameDay(to, 'date')}`;
	}
</script>

{#if view === 'status'}
	<p class="flex items-center gap-2.5 font-bold">
		<span
			class="size-3 shrink-0 rounded-full border-2 border-white {status.open
				? 'bg-leaf'
				: 'bg-ink'}"
			aria-hidden="true"
		></span>
		{statusText}
	</p>
{:else}
	<ul class="divide-y divide-current/25 border-y border-current/25">
		{#each lines as line (line.label)}
			<li class="flex items-baseline justify-between gap-6 py-3 {line.today ? 'font-bold' : ''}">
				<span>{line.label}{line.today ? ` (${dict.status.today})` : ''}</span>
				<span class="whitespace-nowrap tabular-nums">{line.time}</span>
			</li>
		{/each}
	</ul>
{/if}
