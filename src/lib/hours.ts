import { site, type Day, type OpeningWindow } from '$lib/config/site';

export interface OpenStatus {
	open: boolean;
	/** Closing time when open, next opening time when closed. Null if nothing is planned. */
	at: string | null;
	/** Days from today until `at` applies: 0 is today, 1 is tomorrow. */
	inDays: number;
	/** The calendar day `at` falls on (UTC midnight, for formatting). */
	date: Date;
	/** Today's weekday in Amsterdam. */
	today: Day;
	/** Today is on the closedDates list, so the usual hours don't apply. */
	closedToday: boolean;
}

interface Schedule {
	opening: readonly OpeningWindow[];
	closedDates: readonly string[];
}

/** Date#getUTCDay order. */
const week: Day[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const dayInMinutes = 24 * 60;

/** How far ahead to look for the next opening. Longer than any holiday closure. */
const lookAheadDays = 60;

/** The kitchen runs on Amsterdam time, whatever the server or the phone is set to. */
const amsterdam = new Intl.DateTimeFormat('en-GB', {
	timeZone: 'Europe/Amsterdam',
	hourCycle: 'h23',
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
	hour: '2-digit',
	minute: '2-digit'
});

function toMinutes(time: string): number {
	const [hours, minutes] = time.split(':').map(Number);
	return hours * 60 + minutes;
}

function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

/** Is the kitchen open at this moment, and until or from when? */
export function openStatus(now: Date, { opening, closedDates }: Schedule = site): OpenStatus {
	const clock = Object.fromEntries(amsterdam.formatToParts(now).map((p) => [p.type, p.value]));
	const midnight = Date.UTC(+clock.year, +clock.month - 1, +clock.day);
	const minutesNow = +clock.hour * 60 + +clock.minute;
	const today = week[new Date(midnight).getUTCDay()];
	const closedToday = closedDates.includes(isoDate(new Date(midnight)));
	const base = { today, closedToday };

	// Start at yesterday: a window that closes after midnight can still be running.
	for (let inDays = -1; inDays <= lookAheadDays; inDays++) {
		const date = new Date(midnight + inDays * dayInMinutes * 60_000);
		if (closedDates.includes(isoDate(date))) continue;

		const windows = opening
			.filter((w) => w.days.includes(week[date.getUTCDay()]))
			.toSorted((a, b) => toMinutes(a.open) - toMinutes(b.open));

		for (const w of windows) {
			const opens = inDays * dayInMinutes + toMinutes(w.open);
			let closes = inDays * dayInMinutes + toMinutes(w.close);
			if (closes <= opens) closes += dayInMinutes;

			if (minutesNow >= closes) continue;
			if (minutesNow >= opens) return { ...base, open: true, at: w.close, inDays: 0, date };
			return { ...base, open: false, at: w.open, inDays, date };
		}
	}

	return { ...base, open: false, at: null, inDays: 0, date: new Date(midnight) };
}
