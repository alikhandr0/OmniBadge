export const choicePoints = { single: 0.3, multiple: 0.55 };

export function questionType(question) {
  if (!question.options) return 'written';
  return question.options.length === 6 ? 'multiple' : 'single';
}

export function gradeChoice(question, selected) {
  const correctCount = selected.filter(index => question.correct.includes(index)).length;
  const wrongCount = selected.length - correctCount;
  const exact = correctCount === question.correct.length && wrongCount === 0;
  const type = questionType(question);
  const fraction = type === 'single' ? Number(exact) : Math.max(0,
    correctCount / question.correct.length - wrongCount / (question.options.length - question.correct.length));
  return { exact, points: choicePoints[type] * fraction };
}

export function summarizeQuestions(questions, selections) {
  let points = 0;
  let maxPoints = 0;
  let streak = 0;
  let bestStreak = 0;
  let correctCount = 0;
  questions.forEach((question, index) => {
    const type = questionType(question);
    if (type === 'written') return;
    maxPoints += choicePoints[type];
    if (!selections[index]) return;
    const grade = gradeChoice(question, selections[index]);
    points += grade.points;
    correctCount += Number(grade.exact);
    streak = grade.exact ? streak + 1 : 0;
    bestStreak = Math.max(bestStreak, streak);
  });
  return { points, maxPoints, streak, bestStreak, correctCount };
}
