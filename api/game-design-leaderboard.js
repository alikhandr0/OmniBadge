import { createHmac } from 'node:crypto';
import { variants } from '../public/game-design/questions.js';
import { questionType, summarizeQuestions } from '../public/game-design/scoring.js';

const scoreLimit = 10;
const recordLimit = 100;
const writeLimit = 30;

const readBoard = `
  local members = redis.call('ZREVRANGE', KEYS[1], 0, tonumber(ARGV[1]) - 1)
  local entries = {}
  for _, member in ipairs(members) do
    local entry = redis.call('HGET', KEYS[2], member)
    if entry then table.insert(entries, entry) end
  end
  return entries
`;

const writeBoard = `
  local count = redis.call('INCR', KEYS[3])
  if count == 1 then redis.call('EXPIRE', KEYS[3], 300) end
  if count > tonumber(ARGV[5]) then return -1 end
  local previous = redis.call('ZSCORE', KEYS[1], ARGV[1])
  if previous and tonumber(previous) >= tonumber(ARGV[2]) then return 0 end
  redis.call('ZADD', KEYS[1], ARGV[2], ARGV[1])
  redis.call('HSET', KEYS[2], ARGV[1], ARGV[3])
  local overflow = redis.call('ZCARD', KEYS[1]) - tonumber(ARGV[4])
  if overflow > 0 then
    local removed = redis.call('ZRANGE', KEYS[1], 0, overflow - 1)
    for _, member in ipairs(removed) do redis.call('HDEL', KEYS[2], member) end
    redis.call('ZREMRANGEBYRANK', KEYS[1], 0, overflow - 1)
  end
  if redis.call('ZSCORE', KEYS[1], ARGV[1]) then return 1 end
  return 2
`;

const validMode = value => value === 'full' || value === 'part';
const boardKeys = mode => [`gd2:leaderboard:v1:${mode}:rank`, `gd2:leaderboard:v1:${mode}:players`];

function connection() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

async function redis(store, command) {
  const response = await fetch(store.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${store.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(5000),
  });
  const { result, error } = await response.json();
  if (!response.ok || error) throw new Error('Could not reach leaderboard storage.');
  return result;
}

async function listings(store, keys) {
  const rows = await redis(store, ['EVAL', readBoard, keys.length, ...keys, scoreLimit]);
  return rows.map(row => JSON.parse(row));
}

function validatedRun(body) {
  const { name, variant, mode, selections } = body ?? {};
  if (typeof name !== 'string' || name.length > 50 || !Number.isInteger(variant) || !variants[variant] || !validMode(mode) || !Array.isArray(selections)) return null;
  const nickname = name.normalize('NFKC').trim().replace(/\s+/gu, ' ');
  if (!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} _-]{1,23}$/u.test(nickname)) return null;
  const questions = variants[variant].filter(question => mode === 'part' ? questionType(question) === 'multiple' : Boolean(question.options));
  if (selections.length !== questions.length) return null;
  const validSelections = selections.every((selected, index) => {
    const question = questions[index];
    if (!Array.isArray(selected) || selected.length < 1 || selected.length > question.options.length) return false;
    if (questionType(question) === 'single' && selected.length !== 1) return false;
    return new Set(selected).size === selected.length && selected.every(option => Number.isInteger(option) && option >= 0 && option < question.options.length);
  });
  if (!validSelections) return null;
  const summary = summarizeQuestions(questions, selections);
  const score = Math.round(summary.points / summary.maxPoints * 10000);
  return {
    member: nickname.toLocaleLowerCase('en-US'), mode,
    rank: score * 10000 + questions.length * 100 + summary.bestStreak,
    entry: { name: nickname, variant, score: score / 100, streak: summary.bestStreak },
  };
}

function json(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

async function handler(request) {
  if (request.method !== 'GET' && request.method !== 'POST') {
    return json({ error: 'Method not allowed.' }, 405, { Allow: 'GET, POST' });
  }

  const store = connection();
  if (!store) return json({ error: 'The shared leaderboard is awaiting storage setup.' }, 503);

  try {
    if (request.method === 'GET') {
      const mode = new URL(request.url).searchParams.get('mode') ?? 'full';
      if (!validMode(mode)) return json({ error: 'Invalid practice mode.' }, 400);
      return json({ entries: await listings(store, boardKeys(mode)) });
    }

    const origin = request.headers.get('origin');
    const length = Number(request.headers.get('content-length') ?? 0);
    if ((origin && origin !== new URL(request.url).origin) || length > 12000 || !request.headers.get('content-type')?.startsWith('application/json')) {
      return json({ error: 'Invalid request.' }, 400);
    }
    const run = validatedRun(await request.json().catch(() => null));
    if (!run) return json({ error: 'Use a nickname of 2–24 letters, digits, spaces, hyphens or underscores and finish the test.' }, 400);

    const address = request.headers.get('x-vercel-forwarded-for') ?? 'unknown';
    const rateKey = `gd2:leaderboard:v1:rate:${createHmac('sha256', store.token).update(String(address)).digest('hex')}`;
    const keys = boardKeys(run.mode);
    const outcome = await redis(store, ['EVAL', writeBoard, 3, ...keys, rateKey, run.member, run.rank, JSON.stringify(run.entry), recordLimit, writeLimit]);
    if (outcome === -1) return json({ error: 'Too many score submissions. Try again in a few minutes.' }, 429);
    return json({ entries: await listings(store, keys), improved: outcome === 1, belowCutoff: outcome === 2 });
  } catch {
    return json({ error: 'The shared leaderboard is temporarily unavailable.' }, 503);
  }
}

export default { fetch: handler };
