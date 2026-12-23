import { isIPAddress } from '../../src/guards/specials';

describe('isIPAddress', () => {
	it('accepts valid IPv4 and IPv6 addresses', () => {
		const valid = [
			'0.0.0.0',
			'192.168.001.1',
			'255.255.255.255',
			'::',
			'::1',
			'fe80::',
			'2001:DB8::8a2e:370:7334',
			'1:2:3:4:5:6:7:8',
			'::ffff:192.168.0.1',
		];

		expect(valid.filter((ip) => !isIPAddress(ip))).toEqual([]);
	});

	it('rejects invalid addresses', () => {
		const invalid = [
			'',
			'256.300.1.1',
			'999.999.999.999',
			'1.2.3',
			'1.2.3.4.',
			'1.2.3.4.5',
			'a:b',
			'1::2::3',
			'1:2:3:4:5:6:7:8:9',
			'12345::',
			'::ffff:256.0.0.1',
			'[::1]',
			'::1]/a:',
			'localhost',
		];

		expect(invalid.filter(isIPAddress)).toEqual([]);
	});
});
