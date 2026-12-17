import { createHmac } from 'node:crypto';

export function connection() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

export async function redis(store, command) {
  const response = await fetch(store.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${store.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(5000),
  });
  const { result, error } = await response.json();
  if (!response.ok || error) throw new Error('Redis request failed.');
  return result;
}

export function clientKey(request, store, prefix) {
  const address = request.headers.get('x-vercel-forwarded-for') ?? 'unknown';
  const digest = createHmac('sha256', store.token).update(address).digest('hex');
  return `${prefix}:${digest}`;
}

export function json(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

export function validJsonPost(request, maxBytes = 12000) {
  const origin = request.headers.get('origin');
  const length = Number(request.headers.get('content-length') ?? 0);
  return (!origin || origin === new URL(request.url).origin) && length <= maxBytes
    && request.headers.get('content-type')?.startsWith('application/json');
}

export function playerName(input) {
  if (typeof input !== 'string' || input.length > 50) return null;
  const name = input.normalize('NFKC').trim().replace(/\s+/gu, ' ');
  return /^[\p{L}\p{N}][\p{L}\p{M}\p{N} _-]{1,23}$/u.test(name) ? name : null;
}
