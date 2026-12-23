import { Chronos } from '../../src/date/Chronos';
import { isLeapYear } from '../../src/date/guards';

describe('isLeapYear', () => {
	it('treats year 0 as a leap year', () => {
		expect(([0, '0', -4, -400, 2000, 2024] as const).every(isLeapYear)).toBe(true);
		expect(([1, -100, '1900', 2025] as const).some(isLeapYear)).toBe(false);
		expect(Chronos.isLeapYear(0)).toBe(true);
	});
});
