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
