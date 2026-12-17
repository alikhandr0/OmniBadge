const endpoint = '/api/game-design-room';
const sessionKey = 'omnibadge.gd2.room.v1';
const pollInterval = 2000;
const readInvite = () => new URL(window.location.href).searchParams.get('room')?.trim().toUpperCase() ?? '';

function setInvite(code) {
  const url = new URL(window.location.href);
  if (code) url.searchParams.set('room', code);
  else url.searchParams.delete('room');
  history.replaceState(null, '', url);
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function button(value, action, primary = false) {
  const control = element('button', value, `button ${primary ? 'button-primary' : 'button-back'}`);
  control.type = 'button';
  control.addEventListener('click', action);
  return control;
}

function readSession() {
  try {
    const saved = JSON.parse(localStorage.getItem(sessionKey));
    return typeof saved?.code === 'string' && typeof saved?.token === 'string' ? saved : null;
  } catch {
    return null;
  }
}

function saveSession(value) {
  try {
    if (value) localStorage.setItem(sessionKey, JSON.stringify(value));
    else localStorage.removeItem(sessionKey);
  } catch {
    // A room can still be played in a browser with session storage disabled.
  }
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/gu, '-').replace(/\//gu, '_').replace(/=+$/u, '');
}

async function requestRoom(session, action) {
  const headers = session?.token ? { Authorization: `Bearer ${session.token}` } : {};
  let response;
  if (action) {
    response = await fetch(endpoint, {
      method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify(action),
    });
  } else {
    response = await fetch(`${endpoint}?code=${encodeURIComponent(session.code)}`, { headers });
  }
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error ?? 'Unable to reach the game.'), { status: response.status });
  return data;
}

export function createMultiplayer(root, onBack, variants) {
  const questionTotals = variants.map(variant => variant.filter(question => question.options).length);
  let session = readSession();
  let pendingJoin = null;
  let room = null;
  let lastState = '';
  let active = false;
  let busy = false;
  let pollTimer;
  let revision = 0;
  let selected = new Set();
  let priorRound = null;

  const status = element('p', '', 'room-status');
  status.setAttribute('role', 'status');
  const panel = element('div', '', 'room-panel');
  root.append(panel, status);

  function announce(message) {
    status.textContent = message;
  }

  function updateSession(value) {
    session = value;
    saveSession(value);
    if (active) setInvite(value?.code);
  }

  function renderLobbyEntry() {
    const inviteCode = readInvite();
    const heading = element('h2', 'Play with friends', 'room-heading');
    heading.tabIndex = -1;
    const intro = element('p', '2–4 players · +1 correct, −1 incorrect', 'room-subtitle');
    const name = element('input');
    name.type = 'text';
    name.name = 'nickname';
    name.autocomplete = 'nickname';
    name.maxLength = 24;
    name.placeholder = 'Your nickname';
    name.setAttribute('aria-label', 'Your nickname');

    const createHeading = element('h3', 'Create a room');
    const pack = element('select');
    pack.setAttribute('aria-label', 'Question set');
    const choices = questionTotals.map((questions, index) => [`Variant ${index} · ${questions} questions`, String(index)]);
    choices.push([`All variants · ${questionTotals.reduce((sum, n) => sum + n, 0)} questions`, 'all']);
    for (const [label, value] of choices) {
      const option = element('option', label);
      option.value = value;
      pack.append(option);
    }
    const create = button('Create room', () => send({ action: 'create', name: name.value, pack: pack.value === 'all' ? 'all' : Number(pack.value) }), true);

    const roomCode = element('input');
    roomCode.type = 'text';
    roomCode.name = 'roomCode';
    roomCode.value = inviteCode;
    roomCode.placeholder = 'Room code';
    roomCode.maxLength = 6;
    roomCode.autocapitalize = 'characters';
    roomCode.autocomplete = 'off';
    roomCode.setAttribute('aria-label', 'Room code');
    const join = button('Join room', () => {
      const code = roomCode.value.trim().toUpperCase();
      if (pendingJoin?.code !== code) pendingJoin = { code, token: randomToken() };
      send({ action: 'join', code, name: name.value, token: pendingJoin.token });
    });
    roomCode.addEventListener('keydown', event => {
      if (event.key === 'Enter') { event.preventDefault(); join.click(); }
    });

    const roomGrid = element('div', '', 'room-entry');
    for (const [title, field, action] of [[createHeading, pack, create], [element('h3', 'Join a room'), roomCode, join]]) {
      const group = element('section', '', 'room-entry-group');
      group.append(title, field, action);
      roomGrid.append(group);
    }
    const actions = element('div', '', 'room-actions');
    if (session && (!inviteCode || inviteCode === session.code)) {
      actions.append(button(`Resume room ${session.code}`, () => refresh(true)));
    }
    actions.append(button('Back to practice', onBack));
    panel.replaceChildren(heading, intro, name, roomGrid, actions);
  }

  function renderTable(current) {
    const table = element('table', '', 'standings');
    table.setAttribute('aria-label', 'Live standings');
    const headers = table.createTHead().insertRow();
    for (const label of ['Player', 'Correct', 'Wrong', 'Points', ...(current.phase === 'question' ? ['Round'] : [])]) {
      const cell = element('th', label);
      cell.scope = 'col';
      headers.append(cell);
    }
    const body = table.createTBody();
    for (const member of current.players) {
      const row = body.insertRow();
      const name = `${member.name}${member.id === current.you ? ' (you)' : ''}${member.host ? ' · Host' : ''}`;
      [name, member.correct, member.wrong, member.score, ...(current.phase === 'question' ? [member.answered ? 'Answered' : 'Waiting'] : [])]
        .forEach(value => row.append(element('td', String(value))));
    }
    return table;
  }

  function packLabel(current) {
    return current.pack === 'all' ? 'All variants' : `Variant ${current.pack}`;
  }

  function copyInvite(current) {
    const url = new URL('/game-design', window.location.origin);
    url.searchParams.set('room', current.code);
    if (!navigator.clipboard) announce(url.href);
    else navigator.clipboard.writeText(url.href).then(() => announce('Invite link copied.')).catch(() => announce(url.href));
  }

  function renderRoomLobby(current) {
    const isHost = current.players.some(member => member.id === current.you && member.host);
    const actions = element('div', '', 'room-actions');
    actions.append(button('Copy invite link', () => copyInvite(current)));
    if (isHost) {
      const start = button('Start game', () => send({ action: 'start', code: current.code }), true);
      start.disabled = current.players.length < 2;
      actions.append(start);
    }
    actions.append(button('Leave room', () => send({ action: 'leave', code: current.code })));
    panel.replaceChildren(element('h2', `Room ${current.code}`, 'room-heading'),
      element('p', `${packLabel(current)} · ${current.total} questions · ${current.players.length}/4 players`, 'room-subtitle'),
      actions, renderTable(current));
  }

  function renderRound(current) {
    const { question, feedback } = current;
    const isHost = current.players.some(member => member.id === current.you && member.host);
    const answered = Boolean(current.selection);
    const isMultiple = question.options.length === 6;
    const answerSet = new Set(current.selection ?? selected);
    const options = element('fieldset', '', 'options');
    options.append(element('legend', 'Answer options', 'sr-only'));
    options.disabled = answered || Boolean(feedback);
    const submit = button('Submit answer', () => send({ action: 'answer', code: current.code, round: current.round, selection: [...selected] }), true);
    submit.disabled = selected.size === 0;

    for (const [index, text] of question.options.entries()) {
      const option = element('label', '', 'option');
      const input = element('input', '', 'sr-only');
      input.type = isMultiple ? 'checkbox' : 'radio';
      input.name = 'roomAnswer';
      input.checked = answerSet.has(index);
      input.addEventListener('change', () => {
        if (!isMultiple) selected.clear();
        if (input.checked) selected.add(index);
        else selected.delete(index);
        submit.disabled = selected.size === 0;
      });
      if (feedback) {
        option.classList.toggle('is-correct', feedback.correct.includes(index));
        option.classList.toggle('is-wrong', answerSet.has(index) && !feedback.correct.includes(index));
      }
      const mark = element('span', '', `option-mark${isMultiple ? ' is-square' : ''}`);
      mark.setAttribute('aria-hidden', 'true');
      const letter = element('span', `${'ABCDEF'[index]}.`, 'option-letter');
      letter.setAttribute('aria-hidden', 'true');
      option.append(input, mark, letter, element('span', text, 'option-text'));
      options.append(option);
    }

    const questionTitle = element('h2', question.prompt, 'room-question');
    questionTitle.tabIndex = -1;
    panel.replaceChildren(element('p', `${packLabel(current)} · Question ${current.round + 1} of ${current.total}`, 'room-subtitle'),
      element('p', isMultiple ? 'Select all applicable answers.' : 'Select one answer.', 'question-instruction'), questionTitle, options);
    if (feedback) {
      const section = element('section', '', 'feedback');
      section.lang = 'ru';
      const correctLetters = feedback.correct.map(index => 'ABCDEF'[index]).join(', ');
      section.append(element('h3', `Правильный ответ · ${correctLetters}`), element('p', feedback.explanation));
      panel.append(section);
      const next = current.round + 1 === current.total ? 'Show final standings' : 'Next question';
      if (isHost) {
        const actions = element('div', '', 'room-actions');
        actions.append(button(next, () => send({ action: 'next', code: current.code, round: current.round }), true));
        panel.append(actions);
      } else panel.append(element('p', 'Waiting for the host to continue.', 'room-subtitle'));
    } else if (answered) {
      panel.append(element('p', 'Answer locked. Waiting for the other players.', 'room-subtitle'));
    } else {
      const actions = element('div', '', 'room-actions');
      actions.append(submit);
      panel.append(actions);
    }
    panel.append(renderTable(current));
    if (isHost) panel.append(button('End game', () => {
      if (window.confirm('End the game for everyone in this room?')) send({ action: 'end', code: current.code });
    }));
  }

  function renderFinished(current) {
    const actions = element('div', '', 'room-actions');
    actions.append(button('New room', () => {
      room = null;
      lastState = '';
      updateSession(null);
      renderLobbyEntry();
    }, true));
    actions.append(button('Back to practice', onBack));
    const heading = current.phase === 'ended' ? 'Game ended by host' : 'Final standings';
    panel.replaceChildren(element('h2', heading, 'room-heading'), element('p', packLabel(current), 'room-subtitle'), renderTable(current), actions);
  }

  function renderRoom(current) {
    const previousPhase = room?.phase;
    room = current;
    const snapshot = JSON.stringify(current);
    if (snapshot === lastState) return;
    lastState = snapshot;
    const round = `${current.code}:${current.round}`;
    if (priorRound !== round) selected = new Set();
    const focusRound = current.phase === 'question' && (priorRound !== round || previousPhase !== 'question');
    priorRound = round;
    if (current.phase === 'lobby') renderRoomLobby(current);
    else if (current.phase === 'finished' || current.phase === 'ended') renderFinished(current);
    else renderRound(current);
    if (focusRound) panel.querySelector('.room-question').focus({ preventScroll: true });
  }

  function schedule() {
    clearTimeout(pollTimer);
    if (active && session && !['finished', 'ended'].includes(room?.phase)) {
      pollTimer = setTimeout(refresh, document.hidden ? pollInterval * 2.5 : pollInterval);
    }
  }

  async function refresh(resume = false) {
    if (!active || !session || busy) return schedule();
    const currentRevision = revision;
    const currentSession = session;
    try {
      const data = await requestRoom(currentSession);
      if (revision === currentRevision && currentSession === session && active && !busy) {
        const prior = room;
        renderRoom(data.room);
        if (resume || !prior || room.phase !== prior.phase) announce('');
      }
    } catch (error) {
      if (revision !== currentRevision || !active || currentSession !== session || busy) return;
      if (error.status === 401 || error.status === 404) {
        room = null;
        lastState = '';
        updateSession(null);
        renderLobbyEntry();
      }
      announce(error.message);
    } finally {
      schedule();
    }
  }

  async function send(action) {
    if (busy) return;
    busy = true;
    revision++;
    const control = document.activeElement;
    if (control instanceof HTMLButtonElement) control.disabled = true;
    clearTimeout(pollTimer);
    announce('');
    try {
      const data = await requestRoom(session, action);
      if (data.left) {
        room = null;
        lastState = '';
        updateSession(null);
        if (active) renderLobbyEntry();
        return;
      }
      if (action.action === 'create') updateSession({ code: data.room.code, token: data.token });
      if (action.action === 'join') updateSession({ code: data.room.code, token: action.token });
      if (active) renderRoom(data.room);
    } catch (error) {
      announce(error.message);
    } finally {
      if (control instanceof HTMLButtonElement) control.disabled = false;
      busy = false;
      schedule();
    }
  }

  function open() {
    active = true;
    root.hidden = false;
    const inviteCode = readInvite();
    const matchesInvite = !inviteCode || session?.code === inviteCode;
    if (room && matchesInvite) renderRoom(room);
    else renderLobbyEntry();
    if (session && matchesInvite) refresh(true);
  }

  function close() {
    if (active) setInvite(null);
    active = false;
    revision++;
    clearTimeout(pollTimer);
    root.hidden = true;
  }

  return { open, close, hasInvite: Boolean(readInvite()) };
}
