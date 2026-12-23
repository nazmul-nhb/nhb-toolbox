import { parseQueryString, parseQueryStringLiteral } from '../../src/dom/query';

describe('parseQueryString', () => {
	it('does not mix in inherited Object.prototype properties', () => {
		expect(parseQueryString('constructor=x&toString=y')).toEqual({
			constructor: 'x',
			toString: 'y',
		});
		expect(parseQueryStringLiteral('hasOwnProperty=1&valueOf=2')).toEqual({
			hasOwnProperty: '1',
			valueOf: '2',
		});
		expect(parseQueryString('constructor=a&constructor=b')).toEqual({
			constructor: ['a', 'b'],
		});
	});

	it('keeps empty values as strings instead of turning them into 0', () => {
		expect(parseQueryString('foo&b=2&c=&d=%20')).toEqual({ foo: '', b: 2, c: '', d: ' ' });
		expect(parseQueryString('e=&e=0')).toEqual({ e: ['', 0] });
	});
});
