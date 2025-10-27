export const runtime = 'nodejs';

import type { RequestHandler } from '@sveltejs/kit';
import { listArtMock, createArtMock } from '$lib/server/mock';

const useMock = !!process.env.USE_MOCK || !process.env.MONGODB_URI;

export const GET: RequestHandler = async () => {
  // mock for now
  return new Response(JSON.stringify(listArtMock()), {
    headers: { 'content-type': 'application/json' }
  });
};

export const POST: RequestHandler = async ({ request }) => {
  const data = await request.json();
  return new Response(JSON.stringify(createArtMock(data)), {
    status: 201,
    headers: { 'content-type': 'application/json' }
  });
};
