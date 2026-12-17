import { cards } from './cards-data.js';

const storageKey = 'omnibadge.gd2.flashcards.v1';
const byId = id => document.getElementById(id);
const index = new Map(cards.map(card => [card.id, card]));
const topics = [...new Set(cards.map(card => card.topic))];
const labels = { all: 'Вся теория', essentials: 'Экзаменационный минимум', review: 'Трудные карточки' };
const cardElement = byId('card');
const settings = byId('settings');
const title = byId('prompt');
const answer = byId('answer');
const meaning = byId('meaning');
const example = byId('example');
const exampleText = byId('example-text');
const hint = byId('drag-hint');
const topicFilter = byId('topic-filter');

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? {};
  } catch {
    return {};
  }
}

const old = loadProgress();
const marks = Object.fromEntries(Object.entries(old.marks ?? {}).filter(([id, mark]) => index.has(id) && (mark === 'know' || mark === 'later')));
let mode = Object.hasOwn(labels, old.mode) ? old.mode : 'all';
let topic = topics.includes(old.topic) ? old.topic : '';
let order = Array.isArray(old.order) ? old.order.filter(id => index.has(id)) : null;
let position = Math.min(Number.isInteger(old.position) ? Math.max(0, old.position) : 0, order?.length ?? 0);
let undo = old.undo && order?.[position - 1] === old.undo.id ? old.undo : null;
let pointer = null;

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ marks, mode, topic, order, position, undo }));
  } catch {
    // The current pass stays available until the tab is closed.
  }
}

function matching(card) {
  return !topic || card.topic === topic;
}

function startDeck({ includeKnown = false } = {}) {
  order = cards.filter(card => {
    if (!matching(card)) return false;
    if (mode === 'review') return marks[card.id] === 'later';
    if (mode === 'essentials' && !card.essential) return false;
    return includeKnown || marks[card.id] === undefined;
  }).map(card => card.id);
  position = 0;
  undo = null;
  save();
  render();
}

function render() {
  const card = index.get(order[position]);
  const progress = order.length ? Math.round(position / order.length * 100) : 0;
  const laterCount = cards.filter(item => matching(item) && marks[item.id] === 'later').length;
  byId('deck-label').textContent = labels[mode];
  byId('counter').textContent = card ? `${position + 1} / ${order.length}` : `${position} / ${order.length}`;
  byId('progress-fill').style.width = `${progress}%`;
  byId('progress').setAttribute('aria-valuenow', String(progress));
  byId('deck').hidden = !card;
  byId('finish').hidden = Boolean(card);
  byId('undo').disabled = !undo;
  if (card) {
    byId('topic').textContent = card.topic;
    title.textContent = card.prompt;
    meaning.textContent = card.meaning;
    answer.textContent = card.answer;
    example.hidden = !card.example;
    exampleText.textContent = card.example ?? '';
    byId('announcement').textContent = `${position + 1} из ${order.length}. ${card.prompt}. ${card.meaning}`;
    return;
  }
  byId('finish-title').textContent = order.length ? 'Проход завершён' : mode === 'review' ? 'Трудных карточек пока нет' : 'Карточки просмотрены';
  byId('finish-note').textContent = laterCount ? `К повторению: ${laterCount}` : '';
  byId('review').hidden = laterCount === 0;
  byId('restart').textContent = mode === 'review' && laterCount === 0 ? 'Открыть всю теорию' : 'Пройти заново';
}

function mark(value) {
  const id = order[position];
  if (!id) return;
  undo = { id, previous: marks[id] ?? null };
  marks[id] = value;
  position += 1;
  save();
  render();
  if (position === order.length) byId('finish-title').focus({ preventScroll: true });
}

function reverseMark() {
  if (!undo || order[position - 1] !== undo.id) return;
  if (undo.previous) marks[undo.id] = undo.previous;
  else delete marks[undo.id];
  position -= 1;
  undo = null;
  save();
  render();
}

for (const name of topics) topicFilter.add(new Option(name, name));
byId('settings-button').addEventListener('click', () => {
  byId('mode').value = mode;
  topicFilter.value = topic;
  settings.showModal();
});
byId('close-settings').addEventListener('click', () => settings.close());
byId('settings-form').addEventListener('submit', event => {
  event.preventDefault();
  const nextMode = byId('mode').value;
  const nextTopic = topicFilter.value;
  const restart = nextMode !== mode || nextTopic !== topic;
  mode = nextMode;
  topic = nextTopic;
  settings.close();
  if (restart) startDeck();
});

byId('know').addEventListener('click', () => mark('know'));
byId('later').addEventListener('click', () => mark('later'));
byId('undo').addEventListener('click', reverseMark);
byId('review').addEventListener('click', () => { mode = 'review'; startDeck(); });
byId('restart').addEventListener('click', () => {
  if (mode === 'review' && !cards.some(item => matching(item) && marks[item.id] === 'later')) mode = 'all';
  startDeck({ includeKnown: true });
});

cardElement.addEventListener('pointerdown', event => {
  if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
  pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, horizontal: false };
  cardElement.setPointerCapture(event.pointerId);
});
cardElement.addEventListener('pointermove', event => {
  if (pointer?.id !== event.pointerId) return;
  const dx = event.clientX - pointer.x;
  const dy = event.clientY - pointer.y;
  if (!pointer.horizontal && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.25) pointer.horizontal = true;
  if (!pointer.horizontal) return;
  pointer.dx = dx;
  const x = Math.max(-95, Math.min(dx, 95));
  cardElement.classList.add('dragging');
  cardElement.style.transform = `translateX(${x * .55}px) rotate(${x / 28}deg)`;
  hint.hidden = Math.abs(dx) < 25;
  hint.dataset.mark = dx > 0 ? 'know' : 'later';
  hint.textContent = dx > 0 ? 'Знаю' : 'Повторить';
});

function endPointer(event, commit) {
  if (pointer?.id !== event.pointerId) return;
  const { dx, horizontal } = pointer;
  pointer = null;
  if (cardElement.hasPointerCapture(event.pointerId)) cardElement.releasePointerCapture(event.pointerId);
  cardElement.classList.remove('dragging');
  cardElement.style.transform = '';
  hint.hidden = true;
  if (commit && horizontal && Math.abs(dx) >= 62) mark(dx > 0 ? 'know' : 'later');
}

cardElement.addEventListener('pointerup', event => endPointer(event, true));
cardElement.addEventListener('pointercancel', event => endPointer(event, false));
cardElement.addEventListener('lostpointercapture', event => endPointer(event, false));
document.addEventListener('keydown', event => {
  if (settings.open || event.altKey || event.ctrlKey || event.metaKey || event.repeat || position >= order.length) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    mark(event.key === 'ArrowRight' ? 'know' : 'later');
  }
});

if (order === null) startDeck();
else render();
