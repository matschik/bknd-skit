import type { Kysely } from "kysely";
import { D1Database } from "./worker-configuration"
import type { App as BkndApp } from "bknd";
import type { Api as BkndApi } from "bknd/Api";

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			db: Kysely;
			bknd: {
				app: BkndApp;
				api: BkndApi;
			}
		}
		// interface PageData {}
		// interface PageState {}
		interface Platform {
			env: {
			  DB: D1Database;
			  ASSETS: Fetcher;
			  cf: CfProperties;
			  ctx: ExecutionContext;
			};
		}
	}
}

export {};
