import { runInThisContext } from 'node:vm';
import { BanglaCalendar } from '../../src/date/BanglaCalendar';

// Jest hands tests a copy of `process.env`, so `TZ` has to be set from the host context
const hostTz: string | undefined = runInThisContext('process.env.TZ');

beforeAll(() => {
	runInThisContext("process.env.TZ = 'America/New_York'");
});

afterAll(() => {
	runInThisContext(
		hostTz ? `process.env.TZ = ${JSON.stringify(hostTz)}` : 'delete process.env.TZ'
	);
});

describe('BanglaCalendar west of UTC', () => {
	it('keeps the calendar day and weekday of the given date', () => {
		const date = new BanglaCalendar(new Date(2025, 3, 14, 12));

		expect(date.toJSON()).toBe('১৪৩২-০১-০১');
		expect(date.gregorian).toEqual({ year: 2025, month: 4, date: 14 });
		expect(date.weekDay).toBe(1);
		expect(date.toDate().toISOString()).toBe('2025-04-14T00:00:00.000Z');
	});

	it('moves by the requested days, weeks and months', () => {
		const date = new BanglaCalendar(1432, 1, 1);

		expect(date.addDays(0).toJSON()).toBe('১৪৩২-০১-০১');
		expect(date.addDays(1).toJSON()).toBe('১৪৩২-০১-০২');
		expect(date.addDays(-1).toJSON()).toBe('১৪৩১-১২-৩০');
		expect(date.addWeeks(1).toJSON()).toBe('১৪৩২-০১-০৮');
		expect(date.addMonths(1).toJSON()).toBe('১৪৩২-০১-৩১');
		// New York springs forward on 9 March 2025
		expect(new BanglaCalendar(1431, 11, 23).addDays(1).toJSON()).toBe('১৪৩১-১১-২৪');
	});
});
