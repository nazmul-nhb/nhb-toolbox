import { getOrdinal } from '../../src/number/utilities';

describe('getOrdinal', () => {
	it('picks the suffix of a negative number from its absolute value', () => {
		expect([-1, -2, -3, -4].map((n) => getOrdinal(n))).toEqual([
			'-1st',
			'-2nd',
			'-3rd',
			'-4th',
		]);
		expect([-11, -12, -13, -21].map((n) => getOrdinal(n, false))).toEqual([
			'th',
			'th',
			'th',
			'st',
		]);
	});
});
