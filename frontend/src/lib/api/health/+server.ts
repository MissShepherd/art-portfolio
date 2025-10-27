export const runtime = 'nodejs';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async () => {
  return new Response(JSON.stringify({ ok: true, mode: process.env.USE_MOCK ? 'mock' : 'real' }), {
    headers: { 'content-type': 'application/json' }
  });
};
