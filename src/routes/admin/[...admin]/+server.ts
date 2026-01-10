import type { RequestHandler } from "./$types";

const handler: RequestHandler = async ({ request, locals }) => {
   return locals.bknd.app.fetch(request);
};

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
export const PATCH = handler;
export const OPTIONS = handler;
export const HEAD = handler;