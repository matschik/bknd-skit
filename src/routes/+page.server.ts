import { sql } from 'kysely';
import type { PageServerLoad } from './$types';

export const load = (async (event) => {
    const r = await sql<any>`SELECT 1+1 as result`.execute(event.locals.db)
    const result = r.rows[0].result
    return {
        result
    };
}) satisfies PageServerLoad;