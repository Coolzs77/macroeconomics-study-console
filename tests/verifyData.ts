// tests/verifyData.ts
// Comprehensive Data Validation & Assertions for Macroeconomics Study Console

import {
  chaptersMeta,
  recitationQuestions,
  TOTAL_RECITATION_QUESTIONS,
  TOTAL_RECITATION_POINTS,
  homeworkQuestions,
  TOTAL_HOMEWORK_QUESTIONS,
  terminologyQuestions,
  fillInQuestions,
  singleChoiceQuestions,
  calculationQuestions,
  shortAnswerQuestions,
  essayQuestions,
  generateMockExamPaper,
  MACROECONOMICS_KEYWORDS,
} from '../src/data/index';

console.log('====================================================');
console.log('   MACROECONOMICS STUDY CONSOLE - DATA AUDIT        ');
console.log('====================================================\n');

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, details?: string) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${testName}`);
    if (details) console.error(`       Details: ${details}`);
    failCount++;
  }
}

// 1. Recitation Assertions
assert(recitationQuestions.length === 40, 'Recitation question count is 40', `Got ${recitationQuestions.length}`);
assert(TOTAL_RECITATION_QUESTIONS === 40, 'TOTAL_RECITATION_QUESTIONS is 40');
const totalPts = recitationQuestions.reduce((s, q) => s + q.points, 0);
assert(totalPts === TOTAL_RECITATION_POINTS, 'TOTAL_RECITATION_POINTS matches sum', `Sum=${totalPts}, const=${TOTAL_RECITATION_POINTS}`);
assert(chaptersMeta.length === 8, 'Chapters count is 8');
assert(chaptersMeta.reduce((s, c) => s + c.totalQuestions, 0) === 40, 'Chapter totalQuestions sums to 40');
assert(chaptersMeta.reduce((s, c) => s + c.totalPoints, 0) === totalPts, 'Chapter totalPoints matches recitation sum');
assert(recitationQuestions.every((q, i) => q.id === i + 1), 'Recitation IDs strictly continuous 1..40');
assert(recitationQuestions.every(q => q.keywords && q.keywords.length >= 3), 'All recitation questions have >= 3 keywords');
assert(MACROECONOMICS_KEYWORDS.length >= 100, 'MACROECONOMICS_KEYWORDS >= 100 terms', `Got ${MACROECONOMICS_KEYWORDS.length}`);

// 2. Homework Assertions
assert(homeworkQuestions.length === 12, 'Homework count is 12', `Got ${homeworkQuestions.length}`);
assert(TOTAL_HOMEWORK_QUESTIONS === 12, 'TOTAL_HOMEWORK_QUESTIONS is 12');
assert(homeworkQuestions.every((q, i) => q.id === i + 1), 'Homework IDs strictly continuous 1..12');
assert(homeworkQuestions.every(q => q.keywords && q.keywords.length >= 3), 'All homework questions have >= 3 keywords');

// 3. Six Practice Banks Assertions
assert(terminologyQuestions.length === 24, 'Terminology count is 24');
assert(fillInQuestions.length === 30, 'Fill-in count is 30');
assert(singleChoiceQuestions.length === 38, 'Single-choice count is 38');
assert(calculationQuestions.length === 10, 'Calculation count is 10');
assert(shortAnswerQuestions.length === 16, 'Short-answer count is 16');
assert(essayQuestions.length === 6, 'Essay count is 6');

// 4. 100-Point Mock Exam Blueprint Assertion
const paper = generateMockExamPaper();
const termPts = paper.terms.length * 3;
const fillPts = paper.fillIns.reduce((s, q) => s + q.points, 0);
const choicePts = paper.singleChoices.reduce((s, q) => s + q.points, 0);
const calcPts = paper.calculations.reduce((s, q) => s + q.totalPoints, 0);
const shortPts = paper.shortAnswers.reduce((s, q) => s + q.totalPoints, 0);
const essayPts = paper.essay.totalPoints;
const examTotal = termPts + fillPts + choicePts + calcPts + shortPts + essayPts;
assert(examTotal === 100, 'Mock exam total score strictly equals 100', `Got ${examTotal}`);

console.log(`\nSummary: ${passCount} passed, ${failCount} failed.`);
if (failCount > 0) process.exit(1);
