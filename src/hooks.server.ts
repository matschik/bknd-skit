import type { Handle } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';
import { D1Dialect } from 'kysely-d1';
import { Kysely } from 'kysely';
import { createApp } from 'bknd/adapter/cloudflare';
import type { App } from 'bknd';
import type { ApiOptions } from 'bknd/client';
import config from './config';

const dbHook: Handle = async ({ event, resolve }) => {
	const d1Db = event.platform?.env.DB;

	if (!d1Db) {
		throw new Error('D1 database not available');
	}

	const kyselyDb = new Kysely({ dialect: new D1Dialect({ database: d1Db }) });
	event.locals.db = kyselyDb;

	return resolve(event);
};

function createBkndHook(options: {
	adminBasepath?: string;
	assetsPath?: string;
	logoReturnPath?: string;
} = {}): Handle {
	let app: App;

	const {
		adminBasepath = '/admin',
		assetsPath = '/admin/',
		logoReturnPath = '/admin'
	} = options;

	async function getApp(platform?: App.Platform): Promise<App> {
		if (!app) {
			app = await createApp(
				{
					...config,
					adminOptions: {
						adminBasepath,
						assetsPath,
						logoReturnPath
					}
				},
				platform
			);
		}
		return app;
	}

	async function getApi(app: App, apiOptions: ApiOptions = {}, verify = false) {
		const api = app.getApi(apiOptions);

		if (verify && apiOptions.headers) {
			await api.verifyAuth();
		}
		return api;
	}

	return async ({ event, resolve }) => {
		const bkndApp = await getApp(event.platform);

		event.locals.bknd = {
			app: bkndApp,
			api: await getApi(bkndApp, { headers: event.request.headers }, true)
		};

		return resolve(event);
	};
}

export const handle = sequence(dbHook, createBkndHook());
