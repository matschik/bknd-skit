import type { Handle } from '@sveltejs/kit';
import { D1Dialect } from 'kysely-d1';
import { Kysely } from 'kysely';
import { createHandler } from "bknd/adapter/node";
import { d1 as bkndD1 } from "bknd/adapter/cloudflare";

export const handle: Handle = async ({ event, resolve }) => {
	const d1Db = event.platform?.env.DB

	if(!d1Db){
		throw new Error('no db')
	}

	const kyselyDb = new Kysely({ dialect: new D1Dialect({ database: d1Db }) })

	event.locals.db = kyselyDb;

	if(event.url.pathname.startsWith("/admin")){
		const request = event.request;

		// Trick to change /admin/assets to /assets for bknd request handler
		// if (event.url.pathname.startsWith("/admin/assets/")) {
		// 	const newUrl = new URL(event.request.url);
		// 	newUrl.pathname = event.url.pathname.replace("/admin/assets/", "/assets/");
		// 	request = new Request(newUrl.toString(), event.request);
		// }

		// Goals: Scope everything related to bknd under /admin path
		// 1) Serve api at /admin/api
		// 2) Serve assets at /admin/assets
		// 3) Serve Admin UI at /admin
		// /auth/login at /admin/auth/login, etc...
		const bkndRequestHandler = createHandler({
			connection: bkndD1({ binding: d1Db }),
			//serveStatic: serveStaticViaImport(),
			adminOptions: {
				basepath: "/admin",
				//adminBasepath: "/admin", // admin UI path
				assetsPath: "admin/"
			}
		})
		
		return bkndRequestHandler(request)
	}

	const response = await resolve(event);
	return response
};