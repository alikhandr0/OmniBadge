const endpoint = '/api/game-design-leaderboard';

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

async function query(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || 'The shared leaderboard is temporarily unavailable.');
  }
  return response.json();
}

function displayRows(table, caption, entries) {
  table.hidden = entries.length === 0;
  const body = table.tBodies[0];
  body.replaceChildren(...entries.map((entry, index) => {
    const row = element('tr');
    const score = `${new Intl.NumberFormat('en', { maximumFractionDigits: 2 }).format(entry.score)}%`;
    [String(index + 1), entry.name, String(entry.variant), score, String(entry.streak)].forEach(value => row.append(element('td', value)));
    return row;
  }));
  caption.textContent = entries.length ? '' : 'No scores posted yet.';
}

export function createLeaderboard({ variant, mode, selections }) {
  const panel = element('section', '', 'leaderboard');
  const heading = element('h3', 'Shared leaderboard');
  const note = element('p', `${mode === 'part' ? 'Part B' : 'Full variant'} results. Best weighted score per nickname.`);
  const table = element('table');
  table.hidden = true;
  table.setAttribute('aria-label', 'Shared leaderboard');
  const header = table.createTHead().insertRow();
  for (const name of ['Rank', 'Nickname', 'Variant', 'Score', 'Streak']) {
    const cell = element('th', name);
    cell.scope = 'col';
    header.append(cell);
  }
  table.createTBody();
  const boardStatus = element('p', 'Loading scores…', 'leaderboard-status');
  boardStatus.setAttribute('role', 'status');

  const publish = element('form', '', 'publish-score');
  const nickname = element('input');
  nickname.name = 'nickname';
  nickname.placeholder = 'Public nickname';
  nickname.setAttribute('aria-label', 'Public nickname');
  nickname.type = 'text';
  nickname.autoComplete = 'nickname';
  nickname.minLength = 2;
  nickname.maxLength = 24;
  nickname.required = true;
  const postButton = element('button', 'Post score', 'button button-primary');
  postButton.type = 'submit';
  postButton.disabled = true;
  const publishStatus = element('p', '', 'leaderboard-status');
  publishStatus.setAttribute('role', 'status');
  publish.append(nickname, postButton);
  panel.append(heading, note, boardStatus, table, publish, publishStatus);

  query(`${endpoint}?mode=${mode}`).then(({ entries }) => {
    displayRows(table, boardStatus, entries);
  }).catch(error => {
    boardStatus.textContent = error.message;
  }).finally(() => {
    postButton.disabled = false;
  });

  publish.addEventListener('submit', async event => {
    event.preventDefault();
    postButton.disabled = true;
    publishStatus.textContent = 'Posting your score…';
    try {
      const { entries, improved, belowCutoff } = await query(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nickname.value, variant, mode, selections }),
      });
      displayRows(table, boardStatus, entries);
      publishStatus.textContent = improved ? 'Score posted.' : belowCutoff ? 'This score is below the current leaderboard cutoff.' : 'The leaderboard already has an equal or better score under this nickname.';
    } catch (error) {
      publishStatus.textContent = error.message;
    } finally {
      postButton.disabled = false;
    }
  });

  return panel;
}
