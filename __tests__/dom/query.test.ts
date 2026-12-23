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
});
