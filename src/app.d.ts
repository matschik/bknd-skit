import type { Kysely } from "kysely";
import {D1Database} from "../worker-configuration"

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			db: Kysely;
		}
		// interface PageData {}
		// interface PageState {}
		interface Platform {
			env: {
			  DB: D1Database;
			};
		}
	}
}

export {};
