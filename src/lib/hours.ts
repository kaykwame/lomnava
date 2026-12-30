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

/** A closing day, or several in a row. */
export interface Closure {
	/** First and last day (UTC midnight, for formatting). The same for a single day. */
	from: Date;
	to: Date;
	/** Weekday of the first day. */
	weekday: Day;
	/** Today is one of these days. */
	today: boolean;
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

/** How many days beforehand a closing day is announced. */
const noticeDays = 7;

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

/** The kitchen's calendar day, as UTC midnight, and the minutes since it began. */
function kitchenTime(now: Date) {
	const clock = Object.fromEntries(amsterdam.formatToParts(now).map((p) => [p.type, p.value]));
	return {
		midnight: Date.UTC(+clock.year, +clock.month - 1, +clock.day),
		minutesNow: +clock.hour * 60 + +clock.minute
	};
}

function addDays(midnight: number, days: number): Date {
	return new Date(midnight + days * dayInMinutes * 60_000);
}

/** Is the kitchen open at this moment, and until or from when? */
export function openStatus(now: Date, { opening, closedDates }: Schedule = site): OpenStatus {
	const { midnight, minutesNow } = kitchenTime(now);
	const today = week[new Date(midnight).getUTCDay()];
	const closedToday = closedDates.includes(isoDate(new Date(midnight)));
	const base = { today, closedToday };

	// Start at yesterday: a window that closes after midnight can still be running.
	for (let inDays = -1; inDays <= lookAheadDays; inDays++) {
		const date = addDays(midnight, inDays);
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

/**
 * The closing days to announce: from a week ahead until they are over, soonest first.
 * Days in a row become one closure, with its real first and last day.
 */
export function announcedClosures(
	now: Date,
	closedDates: readonly string[] = site.closedDates
): Closure[] {
	const { midnight } = kitchenTime(now);
	const isClosed = (inDays: number) => closedDates.includes(isoDate(addDays(midnight, inDays)));
	const closures: Closure[] = [];

	for (let inDays = 0; inDays <= noticeDays; inDays++) {
		if (!isClosed(inDays)) continue;

		let first = inDays;
		let last = inDays;
		while (isClosed(first - 1)) first--;
		while (isClosed(last + 1)) last++;

		const from = addDays(midnight, first);
		const weekday = week[from.getUTCDay()];
		closures.push({ from, to: addDays(midnight, last), weekday, today: inDays === 0 });
		inDays = last;
	}

	return closures;
}
