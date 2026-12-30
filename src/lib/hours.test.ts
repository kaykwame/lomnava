import { expect, test } from '@playwright/test';
import { announcedClosures, openStatus } from './hours';
import type { OpeningWindow } from './config/site';

const tueToSun: OpeningWindow[] = [
	{ days: ['tue', 'wed', 'thu', 'fri', 'sat', 'sun'], open: '11:00', close: '20:00' }
];

/** Status at a UTC moment. In winter Amsterdam is an hour ahead of that, in summer two. */
function at(iso: string, opening = tueToSun, closedDates: string[] = []) {
	const { open, at, inDays, today, closedToday } = openStatus(new Date(iso), {
		opening,
		closedDates
	});
	return { open, at, inDays, today, closedToday };
}

test('open during the day, until closing time', () => {
	expect(at('2026-01-06T12:00Z')).toMatchObject({ open: true, at: '20:00', today: 'tue' });
});

test('opens and closes on the minute', () => {
	expect(at('2026-01-06T09:59Z')).toMatchObject({ open: false, at: '11:00', inDays: 0 });
	expect(at('2026-01-06T10:00Z')).toMatchObject({ open: true });
	expect(at('2026-01-06T18:59Z')).toMatchObject({ open: true });
	expect(at('2026-01-06T19:00Z')).toMatchObject({ open: false, at: '11:00', inDays: 1 });
});

test('skips the closing day', () => {
	// Sunday evening: Monday is closed, so the next opening is Tuesday.
	expect(at('2026-01-11T20:00Z')).toMatchObject({ open: false, inDays: 2, today: 'sun' });
	expect(at('2026-01-12T12:00Z')).toMatchObject({ open: false, inDays: 1, today: 'mon' });
});

test('follows summer time', () => {
	expect(at('2026-07-07T09:00Z')).toMatchObject({ open: true });
	expect(at('2026-07-07T18:00Z')).toMatchObject({ open: false, inDays: 1 });
	// The night the clocks go forward still counts whole days.
	expect(at('2026-03-28T21:00Z')).toMatchObject({ open: false, at: '11:00', inDays: 1 });
});

test('goes by the date in Amsterdam, not in UTC', () => {
	expect(at('2026-01-05T23:30Z')).toMatchObject({ open: false, inDays: 0, today: 'tue' });
});

test('stays open past midnight', () => {
	const late: OpeningWindow[] = [{ days: ['fri'], open: '17:00', close: '02:00' }];
	expect(at('2026-01-09T22:30Z', late)).toMatchObject({ open: true, at: '02:00', today: 'fri' });
	expect(at('2026-01-10T00:30Z', late)).toMatchObject({ open: true, at: '02:00', today: 'sat' });
	expect(at('2026-01-10T01:00Z', late)).toMatchObject({ open: false, at: '17:00', inDays: 6 });
});

test('handles a break between two openings', () => {
	const split: OpeningWindow[] = [
		{ days: ['tue'], open: '17:00', close: '21:00' },
		{ days: ['tue'], open: '11:00', close: '14:00' }
	];
	expect(at('2026-01-06T11:00Z', split)).toMatchObject({ open: true, at: '14:00' });
	expect(at('2026-01-06T14:00Z', split)).toMatchObject({ open: false, at: '17:00', inDays: 0 });
});

test('one-off closures win over the weekly hours', () => {
	const closed = ['2026-01-06', '2026-01-07'];
	expect(at('2026-01-06T12:00Z', tueToSun, closed)).toEqual({
		open: false,
		at: '11:00',
		inDays: 2,
		today: 'tue',
		closedToday: true
	});
});

test('says nothing about the next opening when none is planned', () => {
	expect(at('2026-01-06T12:00Z', [])).toMatchObject({ open: false, at: null });
});

test('announces a closing day from a week ahead until it is over', () => {
	const announced = (iso: string) => announcedClosures(new Date(iso), ['2026-01-06']);
	const day = new Date('2026-01-06');

	expect(announced('2025-12-29T12:00Z')).toEqual([]);
	expect(announced('2025-12-30T12:00Z')).toEqual([
		{ from: day, to: day, weekday: 'tue', today: false }
	]);
	// It begins and ends at midnight in Amsterdam, not in UTC.
	expect(announced('2026-01-05T22:59Z')).toMatchObject([{ today: false }]);
	expect(announced('2026-01-05T23:00Z')).toMatchObject([{ today: true }]);
	expect(announced('2026-01-06T22:59Z')).toMatchObject([{ today: true }]);
	expect(announced('2026-01-06T23:00Z')).toEqual([]);
});

test('announces closing days in a row as one', () => {
	// In any order, and across the night the clocks go forward.
	const closed = ['2026-03-30', '2026-04-05', '2026-03-28', '2026-03-29'];
	const announced = (iso: string) => announcedClosures(new Date(iso), closed);
	const days = { from: new Date('2026-03-28'), to: new Date('2026-03-30'), weekday: 'sat' };

	// Only the first day is within a week, but the last one is what people want to know.
	expect(announced('2026-03-21T12:00Z')).toEqual([{ ...days, today: false }]);
	expect(announced('2026-03-30T12:00Z')).toMatchObject([
		{ ...days, today: true },
		{ from: new Date('2026-04-05'), weekday: 'sun', today: false }
	]);
});
