import type { UUID, UUIDVersion } from '../hash/types';
import { isArray } from './non-primitives';
import { isString } from './primitives';

/**
 * * Type guard to check if a value is a valid email string.
 * @param value - The value to check.
 * @returns `true` if the value is a valid email, otherwise `false`.
 */
export function isEmail(value: unknown): value is string {
	return isString(value) && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
}

/**
 * * Type guard to check if a value is an array of valid email strings.
 * @param value - The value to check.
 * @returns `true` if the value is an array of valid email strings, otherwise `false`.
 */
export function isEmailArray(value: unknown): value is string[] {
	return isArray(value) && value?.every(isEmail);
}

/**
 * * Type guard to check if a value is a valid date string.
 * @param value - The value to check.
 * @returns `true` if the value is a valid date string, otherwise `false`.
 */
export function isDateString(value: unknown): value is string {
	return isString(value) && !Number.isNaN(Date.parse(value));
}

/**
 * * Type guard to check if a value is a valid UUID (`RFC4122` `v1`-`v8`).
 * @param value - The value to check.
 * @returns `true` if the value matches standard UUID pattern, otherwise `false`.
 */
export function isUUID(value: unknown): value is UUID<UUIDVersion> {
	const h = '[0-9a-f]';
	const expr = new RegExp(`^${h}{8}-${h}{4}-[1-8]${h}{3}-[89ab]${h}{3}-${h}{12}$`, 'i');
	return isString(value) && expr.test(value);
}

/**
 * * Type guard to check if the code is running in a browser environment.
 * @returns `true` if the code is running in a browser, otherwise `false`.
 */
export function isBrowser(): boolean {
	return typeof window !== 'undefined' && typeof document !== 'undefined';
}

/**
 * * Type guard to check if the code is running in a Node.js environment.
 * @returns `true` if the code is running in Node.js, otherwise `false`.
 */
export function isNode(): boolean {
	return (
		typeof process !== 'undefined' &&
		process.versions != null &&
		process.versions.node != null
	);
}

/**
 * * Type guard to check if a value is a valid URL.
 * @param value - The value to check.
 * @returns `true` if the value is a valid URL, otherwise `false`.
 */
export function isURL(value: unknown): value is string {
	try {
		new URL(isString(value) ? value : '');
		return true;
	} catch {
		return false;
	}
}

/**
 * * Type guard to check if a value is a valid Base64 encoded string.
 * @param value - The value to check.
 * @returns `true` if the value is a valid Base64 string, otherwise `false`.
 */
export function isBase64(value: unknown): value is string {
	return (
		isString(value) &&
		/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)
	);
}

/**
 * * Type guard to check if a value is a valid hexadecimal byte sequence.
 * @param value - The value to check, spaced between bytes or un-spaced.
 * @returns `true` if the value is a valid hexadecimal byte sequence, otherwise `false`.
 */
export function isHexString(value: unknown): value is string {
	return (
		isString(value) &&
		/^[\da-fA-F\s]+$/.test(value) &&
		value.replace(/\s+/g, '').length % 2 === 0
	);
}

/**
 * * Type guard to check if a value is a valid binary byte sequence.
 * @param value - The value to check, spaced between bytes or un-spaced.
 * @returns `true` if the value is a valid binary byte sequence, otherwise `false`.
 */
export function isBinaryString(value: unknown): value is string {
	return (
		isString(value) && /^[01\s]+$/.test(value) && value.replace(/\s+/g, '').length % 8 === 0
	);
}

/**
 * * Type guard to check if a value is a valid phone number.
 * @param value - The value to check.
 * @returns `true` if the value is a valid phone number, otherwise `false`.
 */
export function isPhoneNumber(value: unknown): value is string {
	return isString(value) && /^\+?[1-9]\d{1,14}$/.test(value);
}

/**
 * * Type guard to check if a value is a valid IP address (IPv4 or IPv6).
 * @param value - The value to check.
 * @returns `true` if the value is a valid IP address, otherwise `false`.
 */
export function isIPAddress(value: unknown): value is string {
	if (!isString(value)) return false;
	if (/^(?:(?:25[0-5]|2[0-4]\d|[01]?\d?\d)(?:\.(?!$)|$)){4}$/.test(value)) return true;
	if (!/^[\da-f.]*:[\da-f.:]*$/i.test(value)) return false;

	// The URL parser checks IPv6 group count, group length and `::` compression.
	try {
		return Boolean(new URL(`http://[${value}]`));
	} catch {
		return false;
	}
}

/**
 * * Type guard to check if the current environment matches a given string.
 * @param env - The expected environment (e.g., "production", "development").
 * @returns `true` if the value equals to `process.env.NODE_ENV`, otherwise `false`.
 */
export function isEnvironment(env: string): boolean {
	return process.env.NODE_ENV === env;
}

/**
 * * Type guard to check if a value is a string representing a finite number.
 *
 * @remarks
 * - Accepts strings like: `"42"`, `"  -5.5 "`, `"0.123"`, `"-0"`, `"1e5"`.
 * - Rejects strings like: `"NaN"`, `"Infinity"`, `"-Infinity"`, `"abc"`, `""`, `"42abc"`.
 *
 * @param value - The value to test.
 * @returns `true` if the value is a string that fully represents a finite number.
 */
export function isNumericString(value: unknown): value is `${number}` {
	return isString(value) && value?.trim() !== '' && Number.isFinite(Number(value));
}
