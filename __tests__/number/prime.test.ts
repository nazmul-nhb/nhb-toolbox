import { findPrimeNumbers, isPrime } from '../../src/number/prime';

describe('isPrime', () => {
	it('rejects non-integers', () => {
		expect([2.5, 3.5, 4.5, 7.1, 9.5, NaN].filter(isPrime)).toEqual([]);
		expect([2, 3, 4, 5, 9, 11].filter(isPrime)).toEqual([2, 3, 5, 11]);
	});

	it('finds the primes inside a range with fractional bounds', () => {
		expect(findPrimeNumbers(1.5, 5)).toEqual([2, 3, 5]);
		expect(findPrimeNumbers(11, 2.5)).toEqual([3, 5, 7, 11]);
	});
});
