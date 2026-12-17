import { variants } from './questions.js';
import { gradeChoice, questionType, summarizeQuestions } from './scoring.js';
import { createLeaderboard } from './leaderboard.js';

(() => {
  'use strict';

  const storageKey = 'omnibadge.gd2.practice.v1';
  const alphabet = 'ABCDEF';
  const fullBank = variants.map((variant, variantIndex) => variant.map((question, index) => ({ question, index, variantIndex })));
  const partBank = fullBank.map(variant => variant.filter(entry => questionType(entry.question) === 'multiple'));
  const randomBank = fullBank.flat();
  const byId = id => document.getElementById(id);
  const form = byId('question-form');
  const response = byId('response');
  const feedback = byId('feedback');
  const results = byId('results');
  const checkButton = byId('check-button');
  const nextButton = byId('next-button');
  const questionTitle = byId('question-title');
  const resetDialog = byId('reset-dialog');
  const menuDialog = byId('menu-dialog');
  const statsDialog = byId('stats-dialog');

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function button(text, className, action) {
    const node = element('button', text, className);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function emptyAttempt() {
    return { index: 0, answers: {}, drafts: {}, results: false };
  }

  function load() {
    let saved;
    try {
      saved = JSON.parse(window.localStorage.getItem(storageKey));
    } catch {
      // Storage may be disabled in a private browsing context.
    }
    const random = saved?.random;
    const hasRandom = randomBank[random?.entry] && random?.attempt?.answers;
    return {
      active: variants[saved?.active] ? saved.active : 0,
      mode: saved?.mode === 'part' || (saved?.mode === 'random' && hasRandom) ? saved.mode : 'full',
      attempts: variants.map((_, index) => saved?.attempts?.[index] ?? emptyAttempt()),
      partAttempts: variants.map((_, index) => saved?.partAttempts?.[index] ?? emptyAttempt()),
      random: hasRandom ? random : { entry: null, seen: [], attempt: emptyAttempt(), streak: 0 },
    };
  }

  const state = load();

  function attempt() {
    if (state.mode === 'random') return state.random.attempt;
    return (state.mode === 'part' ? state.partAttempts : state.attempts)[state.active];
  }

  function entries() {
    if (state.mode === 'random') return [randomBank[state.random.entry]];
    return (state.mode === 'part' ? partBank : fullBank)[state.active];
  }

  function questions() {
    return entries().map(entry => entry.question);
  }

  function save() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      byId('storage-note').textContent = 'Progress in this session';
    }
  }

  function safeFocus(target) {
    target.focus({ preventScroll: true });
    const top = target.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * .7) target.scrollIntoView({ block: 'start' });
  }

  function goTo(index) {
    if (statsDialog.open) statsDialog.close();
    attempt().index = index;
    attempt().results = false;
    save();
    render({ focus: true });
  }

  function changeMode(mode) {
    if (menuDialog.open) menuDialog.close();
    if (state.mode === mode) return;
    state.mode = mode;
    save();
    render({ focus: true });
  }

  function nextRandom() {
    if (menuDialog.open) menuDialog.close();
    const random = state.random;
    const restarting = random.seen.length >= randomBank.length;
    if (restarting) random.seen = [];
    const seen = new Set(random.seen);
    if (restarting) seen.add(random.entry);
    const unseen = randomBank.map((_, index) => index).filter(index => !seen.has(index));
    random.entry = unseen[Math.floor(Math.random() * unseen.length)];
    random.seen.push(random.entry);
    random.attempt = emptyAttempt();
    state.mode = 'random';
    save();
    render({ focus: true });
  }

  function renderMenu() {
    const isRandom = state.mode === 'random';
    byId('full-mode').setAttribute('aria-pressed', String(state.mode === 'full'));
    byId('part-mode').setAttribute('aria-pressed', String(state.mode === 'part'));
    byId('random-mode').setAttribute('aria-pressed', String(isRandom));
    const variantList = byId('variants');
    variantList.replaceChildren(...variants.map((_, index) => {
      const choice = button(String(index), 'variant-button', () => {
        if (menuDialog.open) menuDialog.close();
        if (state.active === index && !isRandom) return;
        state.active = index;
        if (isRandom) state.mode = 'full';
        save();
        render({ focus: true });
      });
      choice.setAttribute('aria-label', `Variant ${index}${index === 0 ? ', original' : ''}`);
      choice.setAttribute('aria-pressed', String(index === state.active && !isRandom));
      return choice;
    }));
    const source = state.active === 0 ? 'Original practice PDF' : state.active >= 5 ? 'Based on photographed exam papers' : 'Additional practice';
    byId('variant-note').textContent = isRandom ? `Random pool · ${randomBank.length} questions` : `${source} · ${entries().length} questions`;
  }

  function renderProgress(summary) {
    const currentAttempt = attempt();
    const isRandom = state.mode === 'random';
    const count = isRandom ? state.random.seen.length : Object.keys(currentAttempt.answers).length;
    const questionCount = isRandom ? randomBank.length : entries().length;
    byId('progress-title').textContent = isRandom ? 'Random questions drawn' : 'Answered';
    byId('progress-count').textContent = `${count} / ${questionCount}`;
    byId('local-score-title').parentElement.hidden = isRandom;
    byId('local-score').textContent = `${summary.points.toFixed(2)} / ${summary.maxPoints.toFixed(2)}`;
    const streak = isRandom ? state.random.streak : summary.streak;
    byId('stats-streak').textContent = String(streak);
    byId('streak-pill').textContent = `${streak} streak`;
    byId('progress-track').setAttribute('aria-label', isRandom ? 'Random questions drawn' : 'Answered questions');
    byId('progress-track').setAttribute('aria-valuenow', count);
    byId('progress-track').setAttribute('aria-valuemax', questionCount);
    byId('progress-fill').style.width = `${count / questionCount * 100}%`;
    byId('reset-button').hidden = isRandom;
    byId('reset-button').disabled = count === 0 && Object.keys(currentAttempt.drafts).length === 0;

    const map = byId('question-map');
    map.hidden = isRandom;
    map.replaceChildren(...(isRandom ? [] : entries()).map((entry, index) => {
      const answered = Boolean(currentAttempt.answers[index]);
      const item = button(String(entry.index + 1), 'map-button', () => goTo(index));
      item.setAttribute('aria-label', `Question ${entry.index + 1}${answered ? ', answered' : ''}`);
      item.disabled = index > count;
      item.classList.toggle('is-answered', answered);
      if (index === currentAttempt.index && !currentAttempt.results) item.setAttribute('aria-current', 'step');
      return item;
    }));
  }

  function renderOptions(question, saved, draft) {
    const isMultiple = questionType(question) === 'multiple';
    const selected = saved?.selection ?? draft ?? [];
    const fieldset = element('fieldset', '', 'options');
    fieldset.append(element('legend', isMultiple ? 'Answer options' : 'Answer options, choose one', 'sr-only'));

    question.options.forEach((optionText, index) => {
      const option = element('label', '', 'option');
      const input = element('input', '', 'sr-only');
      input.type = isMultiple ? 'checkbox' : 'radio';
      input.name = 'answer';
      input.value = String(index);
      input.disabled = Boolean(saved);
      input.checked = selected.includes(index);

      const letter = element('span', `${alphabet[index]}.`, 'option-letter');
      letter.setAttribute('aria-hidden', 'true');
      const mark = element('span', '', isMultiple ? 'option-mark is-square' : 'option-mark');
      mark.setAttribute('aria-hidden', 'true');
      if (saved) {
        const correct = question.correct.includes(index);
        option.classList.toggle('is-correct', correct);
        option.classList.toggle('is-wrong', !correct && input.checked);
      }
      option.append(input, mark, letter, element('span', optionText, 'option-text'));
      fieldset.append(option);
    });
    response.append(fieldset);
    fieldset.addEventListener('change', () => {
      const selection = [...fieldset.querySelectorAll('input:checked')].map(input => Number(input.value));
      setDraft(selection);
    });
  }

  function renderWriting(saved, draft) {
    const textarea = element('textarea');
    textarea.name = 'writtenAnswer';
    textarea.setAttribute('aria-label', 'Your written answer');
    textarea.placeholder = 'Write your answer and show your reasoning…';
    textarea.value = saved?.text ?? draft ?? '';
    textarea.readOnly = Boolean(saved);
    textarea.addEventListener('input', () => setDraft(textarea.value));
    response.append(textarea);
  }

  function setDraft(value) {
    const currentAttempt = attempt();
    const hasValue = Array.isArray(value) ? value.length > 0 : value.trim().length > 0;
    if (hasValue) currentAttempt.drafts[currentAttempt.index] = value;
    else delete currentAttempt.drafts[currentAttempt.index];
    checkButton.disabled = !hasValue;
    byId('reset-button').disabled = !hasValue && Object.keys(currentAttempt.answers).length === 0 && Object.keys(currentAttempt.drafts).length === 0;
    save();
  }

  function renderFeedback(question, saved, focus) {
    feedback.replaceChildren();
    feedback.hidden = !saved;
    feedback.classList.toggle('is-wrong', saved?.correct === false);
    if (!saved) return;

    const titleText = question.options
      ? `${saved.correct ? 'Верно' : 'Проверь ответ'} · ${question.correct.map(index => alphabet[index]).join(', ')}`
      : 'Образец ответа';
    const title = element('h3', titleText);
    title.id = 'feedback-title';
    title.tabIndex = -1;
    title.lang = 'ru';
    feedback.append(title);

    if (question.options) {
      const correctList = element('ul');
      question.correct.forEach(index => correctList.append(element('li', `${alphabet[index]}. ${question.options[index]}`)));
      const explanation = element('p', question.explanation);
      explanation.lang = 'ru';
      feedback.append(correctList);
      if (questionType(question) === 'multiple') {
        const credit = gradeChoice(question, saved.selection).points;
        const points = element('p', `Баллы за Part B: ${new Intl.NumberFormat('ru', { maximumFractionDigits: 3 }).format(credit)} из 0,55`, 'credit-label');
        points.lang = 'ru';
        feedback.append(points);
      }
      feedback.append(element('h4', question.topic), explanation);
    } else {
      const model = element('p', question.model);
      model.lang = 'ru';
      const heading = element('h4', 'Что проверить в своём ответе');
      heading.lang = 'ru';
      const rubric = element('ul');
      rubric.lang = 'ru';
      question.rubric.forEach(item => rubric.append(element('li', item)));
      const explanation = element('p', question.explanation);
      explanation.lang = 'ru';
      const review = element('div', '', 'review-buttons');
      const choices = [['Covered the key points', 'covered'], ['Needs review', 'review']];
      const controls = choices.map(([text, value]) => button(text, 'button button-back', () => {
        saved.review = saved.review === value ? null : value;
        controls.forEach((control, index) => control.setAttribute('aria-pressed', String(saved.review === choices[index][1])));
        save();
      }));
      controls.forEach((control, index) => control.setAttribute('aria-pressed', String(saved.review === choices[index][1])));
      review.append(...controls);
      feedback.append(model, heading, rubric, review, element('h4', question.topic), explanation);
    }

    if (focus) safeFocus(title);
  }

  function renderResults(focus) {
    const answers = attempt().answers;
    const questionSet = questions();
    const attemptAnswers = Object.values(answers);
    const objectiveCount = questionSet.filter(question => question.options).length;
    const writtenCount = questionSet.length - objectiveCount;
    const writtenReviewed = attemptAnswers.filter(answer => answer.review).length;
    const statsSummary = summarizeQuestions(questionSet, questionSet.map((_, index) => answers[index]?.selection));
    const firstWrong = questionSet.findIndex((_, index) => answers[index]?.correct === false);
    const isPart = state.mode === 'part';
    const heading = element('h2', isPart ? `Variant ${state.active} · Part B complete` : `Variant ${state.active} complete`);
    heading.id = 'results-title';
    heading.tabIndex = -1;
    const stats = element('div', '', 'results-grid');
    const rows = [
      [`${statsSummary.correctCount} / ${objectiveCount}`, 'Choice questions fully correct'],
      [`${statsSummary.points.toFixed(2)} / ${statsSummary.maxPoints.toFixed(2)}`, 'Choice question points'],
      [String(statsSummary.bestStreak), 'Best correct-answer streak'],
    ];
    if (writtenCount) rows.push([`${writtenReviewed} / ${writtenCount}`, 'Written responses self-reviewed']);
    for (const [score, label] of rows) {
      const stat = element('div', '', 'result-stat');
      stat.append(element('strong', score), element('span', label));
      stats.append(stat);
    }
    const actions = element('div', '', 'result-actions');
    actions.append(button(firstWrong >= 0 ? 'Review first missed question' : 'Review answers', 'button button-primary', () => goTo(Math.max(0, firstWrong))));
    actions.append(button(isPart ? 'Retry Part B' : 'Retry this variant', 'button button-back', showReset));
    const note = 'Part B awards partial credit. The streak counts fully correct choices; written responses are self-reviewed.';
    const selections = questionSet.flatMap((question, index) => question.options ? [answers[index]?.selection] : []);
    results.replaceChildren(heading, element('p', note), stats, actions, createLeaderboard({ variant: state.active, mode: state.mode, selections }));
    if (focus) safeFocus(heading);
  }

  function render({ focus = false, focusFeedback = false } = {}) {
    const currentAttempt = attempt();
    const questionSet = questions();
    const summary = summarizeQuestions(questionSet, questionSet.map((_, position) => currentAttempt.answers[position]?.selection));
    renderMenu();
    renderProgress(summary);
    form.hidden = currentAttempt.results;
    results.hidden = !currentAttempt.results;
    if (currentAttempt.results) {
      byId('question-count').textContent = `Variant ${state.active}`;
      renderResults(focus);
      return;
    }

    const index = currentAttempt.index;
    const entry = entries()[index];
    const question = entry.question;
    const type = questionType(question);
    const isRandom = state.mode === 'random';
    const saved = currentAttempt.answers[index];
    const draft = currentAttempt.drafts[index];
    byId('question-count').textContent = isRandom ? `Variant ${entry.variantIndex} · Q${entry.index + 1}` : `Question ${index + 1} of ${entries().length}`;
    questionTitle.textContent = question.prompt;
    byId('question-instruction').textContent = type === 'single' ? 'Select one answer.' : type === 'multiple' ? 'Select all applicable answers. One to three options are correct.' : 'Write an answer, then compare it with the model response.';
    response.replaceChildren();
    if (question.options) renderOptions(question, saved, draft);
    else renderWriting(saved, draft);
    byId('back-button').disabled = index === 0;
    byId('back-button').hidden = isRandom;
    checkButton.hidden = Boolean(saved);
    checkButton.disabled = !draft?.length;
    checkButton.firstChild.textContent = question.options ? 'Check answer ' : 'Show model answer ';
    nextButton.hidden = !saved;
    byId('next-label').textContent = isRandom ? 'Next random question' : index === entries().length - 1 ? 'See results' : 'Next question';
    renderFeedback(question, saved, focusFeedback);
    if (focus) safeFocus(questionTitle);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const currentAttempt = attempt();
    const index = currentAttempt.index;
    const question = entries()[index].question;
    const draft = currentAttempt.drafts[index];
    if (!draft?.length || currentAttempt.answers[index]) return;
    if (question.options) {
      const correct = gradeChoice(question, draft).exact;
      currentAttempt.answers[index] = { selection: draft, correct };
      if (state.mode === 'random') state.random.streak = correct ? state.random.streak + 1 : 0;
    } else {
      currentAttempt.answers[index] = { text: draft.trim(), review: null };
    }
    delete currentAttempt.drafts[index];
    save();
    render({ focusFeedback: true });
  });

  byId('back-button').addEventListener('click', () => goTo(attempt().index - 1));
  byId('menu-button').addEventListener('click', () => menuDialog.showModal());
  byId('close-menu').addEventListener('click', () => menuDialog.close());
  byId('stats-button').addEventListener('click', () => statsDialog.showModal());
  byId('close-stats').addEventListener('click', () => statsDialog.close());
  byId('full-mode').addEventListener('click', () => changeMode('full'));
  byId('part-mode').addEventListener('click', () => changeMode('part'));
  byId('random-mode').addEventListener('click', nextRandom);
  nextButton.addEventListener('click', () => {
    if (state.mode === 'random') {
      nextRandom();
    } else if (attempt().index + 1 < entries().length) {
      goTo(attempt().index + 1);
    } else {
      attempt().results = true;
      save();
      render({ focus: true });
    }
  });
  function showReset() {
    if (menuDialog.open) menuDialog.close();
    const part = state.mode === 'part';
    byId('reset-title').textContent = part ? 'Reset Part B practice?' : 'Reset this variant?';
    byId('reset-description').textContent = part ? 'Your Part B practice answers for this variant will be cleared.' : 'Your answers and progress for this variant will be cleared.';
    resetDialog.returnValue = '';
    resetDialog.showModal();
  }

  byId('reset-button').addEventListener('click', showReset);
  resetDialog.addEventListener('close', () => {
    if (resetDialog.returnValue !== 'reset') return;
    resetDialog.returnValue = '';
    (state.mode === 'part' ? state.partAttempts : state.attempts)[state.active] = emptyAttempt();
    save();
    render({ focus: true });
  });

  render();
})();
