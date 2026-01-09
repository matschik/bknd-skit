import type { Handle } from '@sveltejs/kit';
import { D1Dialect } from 'kysely-d1';
import { Kysely, sql } from 'kysely';

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	const d1Db = event.platform?.env.DB

	if(!d1Db){
		throw new Error('no db')
	}

	const kyselyDb = new Kysely({ dialect: new D1Dialect({ database: d1Db }) })

	const r = await sql`SELECT 1+1 as result`.execute(kyselyDb)

	console.log(r.rows)

	return response;
};