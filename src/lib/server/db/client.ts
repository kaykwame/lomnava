import { neon } from '@neondatabase/serverless';
import { env } from '$env/dynamic/private';

/**
 * Lazy singleton around the Neon HTTP driver.
 *
 * Returns `null` when DATABASE_URL is unset — callers then serve the typed
 * fallback dataset (see fallback.ts) so the site works before the Neon
 * project exists. The connection string itself must never be logged.
 */

type Sql = ReturnType<typeof neon>;

let sql: Sql | null | undefined;
let warned = false;

export function getSql(): Sql | null {
	if (sql === undefined) {
		sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;
	}
	if (sql === null && !warned) {
		warned = true;
		console.warn('[db] DATABASE_URL is not set — serving the built-in fallback menu.');
	}
	return sql;
}

/** How long a page waits for the database before it carries on without it. */
const patienceMs = 5_000;

/**
 * The result of a query, or `null` when it fails or takes too long. A database
 * problem then costs the visitor the menu, not the address and phone number.
 */
export async function orNull<T>(query: Promise<T>): Promise<T | null> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const tooLong = new Promise<never>((_, reject) => {
		timer = setTimeout(() => reject(new Error(`no answer in ${patienceMs} ms`)), patienceMs);
	});

	try {
		return await Promise.race([query, tooLong]);
	} catch (error) {
		// Only the message: the whole error object can carry connection details.
		console.error('[db] query failed:', error instanceof Error ? error.message : 'unknown error');
		return null;
	} finally {
		clearTimeout(timer);
	}
}
