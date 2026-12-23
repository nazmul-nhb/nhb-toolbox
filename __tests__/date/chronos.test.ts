import { runInThisContext } from 'node:vm';
import { Chronos, chronos } from '../../src/index';
import { CURRENCY_LOCALES, LOCALE_CODES } from '../../src/number/constants';

describe('Time must be same as the Date constructor', () => {
	const stringifyDate = (date: Date) => {
		return JSON.stringify(date).split('.')[0];
	};

	it('chronos.toDate() and new Date() should be equal after trimming milliseconds', () => {
		expect(stringifyDate(chronos().toDate())).toBe(stringifyDate(new Date()));
	});

	it('chronos.toDate() and new Date() should be equal after trimming milliseconds for UTC times', () => {
		expect(stringifyDate(chronos().toUTC().toDate())).toBe(stringifyDate(new Date()));
	});
});

describe('chronos.toLocaleString should not throw for locals arguments', () => {
	const SAMPLE = [...Object.values(CURRENCY_LOCALES), ...LOCALE_CODES];

	for (const locale of SAMPLE) {
		it(`should not throw for locale: ${locale}`, () => {
			expect(() => {
				chronos().toLocaleString(locale);
			}).not.toThrow();
		});
	}
});

describe('Chronos month and year arithmetic', () => {
	const day = (date: Chronos) => date.format('YYYY-MM-DD');

	it('stops at the last day of a shorter month', () => {
		expect(day(new Chronos('2025-01-31T12:00:00').add(1, 'month'))).toBe('2025-02-28');
		expect(day(new Chronos('2025-03-31T12:00:00').subtract(1, 'month'))).toBe('2025-02-28');
		expect(day(new Chronos('2024-05-31T12:00:00').addMonths(-1))).toBe('2024-04-30');
		expect(day(new Chronos('2024-01-31T12:00:00').addMonths(13))).toBe('2025-02-28');
		expect(day(new Chronos('2024-02-29T12:00:00').addYears(1))).toBe('2025-02-28');
	});

	it('keeps the day when the target month has it', () => {
		expect(day(new Chronos('2025-02-28T12:00:00').add(1, 'month'))).toBe('2025-03-28');
		expect(day(new Chronos('2024-02-29T12:00:00').addYears(4))).toBe('2028-02-29');
		expect(day(new Chronos('2025-01-31T12:00:00').add(1, 'day'))).toBe('2025-02-01');
	});
});

describe('Chronos month arithmetic across a DST gap', () => {
	// Jest hands tests a copy of `process.env`, so `TZ` has to be set from the host context
	const hostTz: string | undefined = runInThisContext('process.env.TZ');

	beforeAll(() => {
		runInThisContext("process.env.TZ = 'Australia/Sydney'");
	});

	afterAll(() => {
		runInThisContext(
			hostTz ? `process.env.TZ = ${JSON.stringify(hostTz)}` : 'delete process.env.TZ'
		);
	});

	it('keeps the time when the overflowed date does not have it', () => {
		// 1 October 2023, 02:30 does not exist in Sydney
		const result = new Chronos('2023-08-31T02:30:45.123').add(1, 'month');

		expect(result.format('YYYY-MM-DD HH:mm:ss:mss')).toBe('2023-09-30 02:30:45:123');
	});
});
