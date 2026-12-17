(() => {
  'use strict';

  const variants = window.GD2_VARIANTS;
  const storageKey = 'omnibadge.gd2.practice.v1';
  const alphabet = 'ABCDEF';
  const questionCount = 15;
  const objectiveCount = 13;
  const byId = id => document.getElementById(id);
  const form = byId('question-form');
  const response = byId('response');
  const feedback = byId('feedback');
  const results = byId('results');
  const checkButton = byId('check-button');
  const nextButton = byId('next-button');
  const questionTitle = byId('question-title');
  const resetDialog = byId('reset-dialog');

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
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey));
      if (saved?.attempts?.length === variants.length && variants[saved.active]) return saved;
    } catch {
      // Storage may be disabled in a private browsing context.
    }
    return { active: 0, attempts: variants.map(emptyAttempt) };
  }

  const state = load();
  const attempt = () => state.attempts[state.active];
  const questions = () => variants[state.active];
  const current = () => questions()[attempt().index];

  function save() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      document.querySelector('.progress-foot > span').textContent = 'Progress in this session';
    }
  }

  function safeFocus(target) {
    target.focus({ preventScroll: true });
    const top = target.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * .7) target.scrollIntoView({ block: 'start' });
  }

  function goTo(index) {
    attempt().index = index;
    attempt().results = false;
    save();
    render({ focus: true });
  }

  function renderSidebar() {
    const variantList = byId('variants');
    variantList.replaceChildren(...variants.map((_, index) => {
      const choice = button(String(index), 'variant-button', () => {
        if (state.active === index) return;
        state.active = index;
        save();
        render({ focus: true });
      });
      choice.setAttribute('aria-label', `Variant ${index}${index === 0 ? ', original' : ''}`);
      choice.setAttribute('aria-pressed', String(index === state.active));
      return choice;
    }));
    byId('variant-note').textContent = state.active === 0 ? 'Variant 0 · Original practice PDF' : `Variant ${state.active} · Additional practice`;

    const currentAttempt = attempt();
    const count = Object.keys(currentAttempt.answers).length;
    byId('progress-count').textContent = `${count} / ${questionCount}`;
    byId('progress-track').setAttribute('aria-valuenow', count);
    byId('progress-fill').style.width = `${count / questionCount * 100}%`;
    byId('reset-button').disabled = count === 0 && Object.keys(currentAttempt.drafts).length === 0;

    byId('question-map').replaceChildren(...questions().map((_, index) => {
      const answered = Boolean(currentAttempt.answers[index]);
      const item = button(String(index + 1), 'map-button', () => goTo(index));
      item.setAttribute('aria-label', `Question ${index + 1}${answered ? ', answered' : ''}`);
      item.disabled = index > count;
      item.classList.toggle('is-answered', answered);
      if (index === currentAttempt.index && !currentAttempt.results) item.setAttribute('aria-current', 'step');
      return item;
    }));
  }

  function renderOptions(question, saved, draft) {
    const isMultiple = attempt().index >= 10;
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

      const letter = element('span', alphabet[index], 'option-letter');
      letter.setAttribute('aria-hidden', 'true');
      const mark = element('span', '', isMultiple ? 'option-mark is-square' : 'option-mark');
      mark.setAttribute('aria-hidden', 'true');
      if (saved) {
        const correct = question.correct.includes(index);
        option.classList.toggle('is-correct', correct);
        option.classList.toggle('is-wrong', !correct && input.checked);
      }
      option.append(input, letter, element('span', optionText), mark);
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
      feedback.append(correctList, element('h4', question.topic), explanation);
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
    const attemptAnswers = Object.values(attempt().answers);
    const objectiveCorrect = attemptAnswers.filter(answer => answer.correct === true).length;
    const writtenReviewed = attemptAnswers.filter(answer => answer.review).length;
    const firstWrong = questions().findIndex((_, index) => attempt().answers[index]?.correct === false);
    const heading = element('h2', `Variant ${state.active} complete`);
    heading.id = 'results-title';
    heading.tabIndex = -1;
    const stats = element('div', '', 'results-grid');
    for (const [score, label] of [[`${objectiveCorrect} / ${objectiveCount}`, 'Choice questions correct'], [`${writtenReviewed} / 2`, 'Written responses self-reviewed']]) {
      const stat = element('div', '', 'result-stat');
      stat.append(element('strong', score), element('span', label));
      stats.append(stat);
    }
    const actions = element('div', '', 'result-actions');
    actions.append(button(firstWrong >= 0 ? 'Review first missed question' : 'Review answers', 'button button-primary', () => goTo(Math.max(0, firstWrong))));
    actions.append(button('Retry this variant', 'button button-back', () => resetDialog.showModal()));
    results.replaceChildren(heading, element('p', 'Multiple-choice questions count as correct when the complete selection matches.'), stats, actions);
    if (focus) safeFocus(heading);
  }

  function render({ focus = false, focusFeedback = false } = {}) {
    const currentAttempt = attempt();
    renderSidebar();
    form.hidden = currentAttempt.results;
    results.hidden = !currentAttempt.results;
    if (currentAttempt.results) {
      renderResults(focus);
      return;
    }

    const index = currentAttempt.index;
    const question = current();
    const saved = currentAttempt.answers[index];
    const draft = currentAttempt.drafts[index];
    byId('question-part').textContent = index < 10 ? 'Part A · Single choice' : index < 13 ? 'Part B · Multiple choice' : 'Part C · Written response';
    byId('question-count').textContent = `Question ${index + 1} of ${questionCount}`;
    questionTitle.textContent = question.prompt;
    byId('question-instruction').textContent = index < 10 ? 'Select one answer.' : index < 13 ? 'Select all applicable answers.' : 'Write an answer, then compare it with the model response.';
    response.replaceChildren();
    if (question.options) renderOptions(question, saved, draft);
    else renderWriting(saved, draft);
    byId('back-button').disabled = index === 0;
    checkButton.hidden = Boolean(saved);
    checkButton.disabled = !draft?.length;
    checkButton.firstChild.textContent = question.options ? 'Check answer ' : 'Show model answer ';
    nextButton.hidden = !saved;
    byId('next-label').textContent = index === questionCount - 1 ? 'See results' : 'Next question';
    renderFeedback(question, saved, focusFeedback);
    if (focus) safeFocus(questionTitle);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const currentAttempt = attempt();
    const index = currentAttempt.index;
    const question = current();
    const draft = currentAttempt.drafts[index];
    if (!draft?.length || currentAttempt.answers[index]) return;
    if (question.options) {
      const correct = draft.length === question.correct.length && question.correct.every(answer => draft.includes(answer));
      currentAttempt.answers[index] = { selection: draft, correct };
    } else {
      currentAttempt.answers[index] = { text: draft.trim(), review: null };
    }
    delete currentAttempt.drafts[index];
    save();
    render({ focusFeedback: true });
  });

  byId('back-button').addEventListener('click', () => goTo(attempt().index - 1));
  nextButton.addEventListener('click', () => {
    if (attempt().index + 1 < questionCount) {
      goTo(attempt().index + 1);
    } else {
      attempt().results = true;
      save();
      render({ focus: true });
    }
  });
  byId('reset-button').addEventListener('click', () => resetDialog.showModal());
  resetDialog.addEventListener('close', () => {
    if (resetDialog.returnValue !== 'reset') return;
    resetDialog.returnValue = '';
    state.attempts[state.active] = emptyAttempt();
    save();
    render({ focus: true });
  });

  render();
})();
