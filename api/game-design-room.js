import { createHash, randomBytes, randomInt } from 'node:crypto';
import { variants } from '../public/game-design/questions.js';
import { gradeChoice } from '../public/game-design/scoring.js';
import { clientKey, connection, json, playerName, redis, validJsonPost } from '../server/game-design-redis.js';

const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const roomLife = 8 * 60 * 60;
const maxPlayers = 4;
const packQuestions = variants.map(variant => variant.filter(question => question.options));
const allQuestions = packQuestions.flat();
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/u;
const CODE_PATTERN = /^[A-HJ-NP-Z2-9]{6}$/u;

const storeRoom = `
  if redis.call('GET', KEYS[1]) ~= ARGV[1] then return 0 end
  redis.call('SET', KEYS[1], ARGV[2], 'EX', ARGV[3])
  return 1
`;

const entryLimit = `
  local count = redis.call('INCR', KEYS[1])
  if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
  return count
`;

function failure(message, status = 400) {
  return json({ error: message }, status);
}

const roomKey = code => `gd2:room:v1:${code}`;
const hashToken = token => createHash('sha256').update(token).digest('hex');
const getRoomCode = input => typeof input === 'string' && CODE_PATTERN.test(input) ? input : null;
const questionsFor = pack => pack === 'all' ? allQuestions : packQuestions[pack];

function player(token, name, host = false) {
  return { id: randomBytes(8).toString('hex'), auth: hashToken(token), name, host, correct: 0, wrong: 0 };
}

function identify(room, request) {
  const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/iu)?.[1];
  if (!token || !TOKEN_PATTERN.test(token)) return undefined;
  const digest = hashToken(token);
  return room.players.find(member => member.auth === digest);
}

function score(member) {
  return member.correct - member.wrong;
}

function roomView(room, member) {
  const questions = questionsFor(room.pack);
  const question = questions[room.round];
  const isActive = room.phase === 'question' || room.phase === 'reveal';
  return {
    code: room.code, pack: room.pack, phase: room.phase, round: room.round, total: questions.length,
    you: member.id,
    players: [...room.players].sort((a, b) => score(b) - score(a) || b.correct - a.correct).map(person => ({
      id: person.id, name: person.name, host: person.host, correct: person.correct, wrong: person.wrong,
      score: score(person), answered: Boolean(room.answers[person.id]),
    })),
    question: isActive ? { prompt: question.prompt, options: question.options } : null,
    selection: isActive ? room.answers[member.id] ?? null : null,
    feedback: room.phase === 'reveal' ? { correct: question.correct, explanation: question.explanation } : null,
  };
}

function validSelection(question, selected) {
  return Array.isArray(selected) && selected.length >= 1 && selected.length <= question.options.length
    && (question.options.length === 6 || selected.length === 1)
    && new Set(selected).size === selected.length
    && selected.every(option => Number.isInteger(option) && option >= 0 && option < question.options.length);
}

async function createRoom(store, request, body) {
  const name = playerName(body.name);
  const validPack = body.pack === 'all' || (Number.isInteger(body.pack) && Boolean(packQuestions[body.pack]));
  if (!name || !validPack) return failure('Choose a question set and a nickname of 2–24 letters or digits.');
  const attempts = await redis(store, ['EVAL', entryLimit, 1, clientKey(request, store, 'gd2:room:create'), 3600]);
  if (Number(attempts) > 12) return failure('Too many rooms created. Try again later.', 429);

  const token = randomBytes(32).toString('base64url');
  const host = player(token, name, true);
  for (let attempt = 0; attempt < 4; attempt++) {
    const code = Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join('');
    const room = { code, pack: body.pack, phase: 'lobby', round: 0, players: [host], answers: {} };
    if (await redis(store, ['SET', roomKey(code), JSON.stringify(room), 'NX', 'EX', roomLife])) {
      return json({ room: roomView(room, host), token }, 201);
    }
  }
  return failure('Couldn’t reserve a room code. Try again.', 503);
}

function join(room, body) {
  const name = playerName(body.name);
  if (!name || typeof body.token !== 'string' || !TOKEN_PATTERN.test(body.token)) return failure('Enter a nickname of 2–24 letters or digits.');
  const known = room.players.find(member => member.auth === hashToken(body.token));
  if (known) return { member: known, change: false };
  if (room.phase !== 'lobby') return failure('This game has already started.', 409);
  if (room.players.length >= maxPlayers) return failure('This room already has four players.', 409);
  if (room.players.some(member => member.name.toLowerCase() === name.toLowerCase())) return failure('That nickname is already in use in this room.', 409);
  const guest = player(body.token, name);
  room.players.push(guest);
  return { member: guest, change: true };
}

function act(room, member, body) {
  if (body.action === 'start') {
    if (!member.host) return failure('Only the host can start the game.', 403);
    if (room.phase !== 'lobby') return { member, change: false };
    if (room.players.length < 2) return failure('At least two players are needed to start.', 409);
    room.phase = 'question';
  } else if (body.action === 'answer') {
    if (body.round !== room.round) return failure('The room has already moved to another question.', 409);
    if (room.answers[member.id]) return { member, change: false };
    if (room.phase !== 'question') return failure('This question is closed.', 409);
    const question = questionsFor(room.pack)[room.round];
    if (!validSelection(question, body.selection)) return failure('Check your answer selection.');
    room.answers[member.id] = body.selection;
    if (room.players.every(person => room.answers[person.id])) {
      for (const person of room.players) {
        const { exact } = gradeChoice(question, room.answers[person.id]);
        person.correct += Number(exact);
        person.wrong += Number(!exact);
      }
      room.phase = 'reveal';
    }
  } else if (body.action === 'next') {
    if (!member.host) return failure('Only the host can advance the game.', 403);
    if (body.round !== room.round || room.phase !== 'reveal') return failure('Wait until everyone has answered.', 409);
    if (room.round + 1 === questionsFor(room.pack).length) room.phase = 'finished';
    else {
      room.round++;
      room.phase = 'question';
      room.answers = {};
    }
  } else if (body.action === 'leave') {
    if (room.phase !== 'lobby') return failure('The game has started. You can reconnect to finish your round.', 409);
    const index = room.players.findIndex(person => person.id === member.id);
    room.players.splice(index, 1);
    if (member.host && room.players.length) room.players[0].host = true;
    if (room.players.length === 0) room.phase = 'finished';
    return { member, change: true, left: true };
  } else if (body.action === 'end') {
    if (!member.host) return failure('Only the host can end the game.', 403);
    if (room.phase !== 'question' && room.phase !== 'reveal') return { member, change: false };
    room.phase = 'ended';
  } else {
    return failure('Unknown room action.');
  }
  return { member, change: true };
}

async function handler(request) {
  if (request.method !== 'GET' && request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, { Allow: 'GET, POST' });
  const store = connection();
  if (!store) return failure('Multiplayer is awaiting the shared storage connection.', 503);
  try {
    const query = new URL(request.url).searchParams;
    const isRead = request.method === 'GET';
    if (!isRead && !validJsonPost(request, 2500)) return failure('Invalid request.');
    const body = isRead ? {} : await request.json().catch(() => null);
    if (!body || typeof body !== 'object') return failure('Invalid request.');
    if (body.action === 'create') return await createRoom(store, request, body);
    const code = getRoomCode(isRead ? query.get('code') : body.code);
    if (!code) return failure('Enter a six-character room code.');
    if (body.action === 'join') {
      const attempts = await redis(store, ['EVAL', entryLimit, 1, clientKey(request, store, 'gd2:room:join'), 60]);
      if (Number(attempts) > 30) return failure('Too many join attempts. Try again in a minute.', 429);
    }
    const key = roomKey(code);
    for (let retry = 0; retry < 8; retry++) {
      const raw = await redis(store, ['GET', key]);
      if (!raw) return failure('Room not found or expired.', 404);
      const room = JSON.parse(raw);
      const member = identify(room, request);
      if (isRead) return member ? json({ room: roomView(room, member) }) : failure('Your room session is no longer active.', 401);
      const result = body.action === 'join' ? join(room, body) : member ? act(room, member, body) : failure('Your room session is no longer active.', 401);
      if (result instanceof Response) return result;
      if (!result.change) return json({ room: roomView(room, result.member) });
      if (Number(await redis(store, ['EVAL', storeRoom, 1, key, raw, JSON.stringify(room), roomLife])) === 1) {
        return result.left ? json({ left: true }) : json({ room: roomView(room, result.member) });
      }
    }
    return failure('The room changed while this action was saving. Try again.', 409);
  } catch {
    return failure('The shared game is temporarily unavailable.', 503);
  }
}

export default { fetch: handler };
