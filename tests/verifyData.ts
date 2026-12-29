// tests/verifyData.ts
// Comprehensive Data Validation & Source Taxonomy / KaTeX Audit for Macroeconomics Study Console v2.0

import katex from 'katex';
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
  QUESTION_SOURCE_LABELS,
} from '../src/data/index';
import { HANDBOOK_SECTIONS } from '../src/data/handbookSections';

console.log('====================================================');
console.log('   MACROECONOMICS STUDY CONSOLE v2.0 - DATA AUDIT   ');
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
assert(recitationQuestions.length === 48, 'Recitation question count is 48', `Got ${recitationQuestions.length}`);
assert(TOTAL_RECITATION_QUESTIONS === 48, 'TOTAL_RECITATION_QUESTIONS is 48');
const totalPts = recitationQuestions.reduce((s, q) => s + q.points, 0);
assert(totalPts === TOTAL_RECITATION_POINTS, 'TOTAL_RECITATION_POINTS matches sum', `Sum=${totalPts}, const=${TOTAL_RECITATION_POINTS}`);
assert(chaptersMeta.length === 8, 'Chapters count is 8');
const expectedIds = [9, 10, 11, 12, 13, 14, 15, 16];
assert(
  chaptersMeta.every((c, i) => c.id === expectedIds[i]),
  'chaptersMeta IDs strictly follow Ma-Project order [9..16]',
  `Got [${chaptersMeta.map((c) => c.id).join(',')}]`
);
const expectedPrefixes = ['第九章', '第十章', '第十一章', '第十二章', '第十三章', '第十四章', '第十五章', '第十六章'];
assert(
  chaptersMeta.every((c, i) => c.title.startsWith(expectedPrefixes[i])),
  'chaptersMeta titles follow Ma-Project 第九章..第十六章'
);
assert(
  recitationQuestions.every((q) => q.chapterId >= 9 && q.chapterId <= 16),
  'All 48 recitation questions use chapterId in 9..16'
);
assert(chaptersMeta.reduce((s, c) => s + c.totalQuestions, 0) === 48, 'Chapter totalQuestions sums to 48');
assert(chaptersMeta.reduce((s, c) => s + c.totalPoints, 0) === totalPts, 'Chapter totalPoints matches recitation sum');
assert(recitationQuestions.every((q, i) => q.id === i + 1), 'Recitation IDs strictly continuous 1..48');
assert(recitationQuestions.every((q) => q.keywords && q.keywords.length >= 3), 'All recitation questions have >= 3 keywords');
assert(recitationQuestions.every((q) => Boolean(q.handbookAnchor)), 'All 48 recitation questions have handbookAnchor');
assert(MACROECONOMICS_KEYWORDS.length >= 100, 'MACROECONOMICS_KEYWORDS >= 100 terms', `Got ${MACROECONOMICS_KEYWORDS.length}`);

// Check GFM three-line tables in key recitation cards
const tableCount = recitationQuestions.filter((q) => /\n\|[^\n]+\|\n\|[\s:|-]+\|/.test(q.content)).length;
assert(tableCount >= 5, 'At least 5 recitation cards contain GFM three-line comparison tables', `Found ${tableCount}`);

// 2. Homework Assertions
assert(homeworkQuestions.length === 14, 'Homework count is 14', `Got ${homeworkQuestions.length}`);
assert(TOTAL_HOMEWORK_QUESTIONS === 14, 'TOTAL_HOMEWORK_QUESTIONS is 14');
assert(homeworkQuestions.every((q, i) => q.id === i + 1), 'Homework IDs strictly continuous 1..14');
assert(homeworkQuestions.every((q) => q.keywords && q.keywords.length >= 3), 'All homework questions have >= 3 keywords');

// 3. Six Practice Banks Assertions
assert(terminologyQuestions.length === 44, 'Terminology count is 44', `Got ${terminologyQuestions.length}`);
assert(fillInQuestions.length === 36, 'Fill-in count is 36', `Got ${fillInQuestions.length}`);
assert(singleChoiceQuestions.length === 56, 'Single-choice count is 56', `Got ${singleChoiceQuestions.length}`);
assert(calculationQuestions.length === 15, 'Calculation count is 15', `Got ${calculationQuestions.length}`);
assert(shortAnswerQuestions.length === 22, 'Short-answer count is 22', `Got ${shortAnswerQuestions.length}`);
assert(essayQuestions.length === 8, 'Essay count is 8', `Got ${essayQuestions.length}`);
assert(HANDBOOK_SECTIONS.length === 14, 'HANDBOOK_SECTIONS count is exactly 14', `Got ${HANDBOOK_SECTIONS.length}`);

// 4. 100% Source Metadata Coverage & Cleanliness
const allPracticeItems: Array<{ label: string; sourceCategory?: string; sourceLabel?: string; text: string }> = [
  ...homeworkQuestions.map((q) => ({ label: `hw#${q.id}`, sourceCategory: q.sourceCategory, sourceLabel: q.sourceLabel, text: q.question })),
  ...terminologyQuestions.map((q) => ({ label: `term#${q.id}`, sourceCategory: q.sourceCategory, sourceLabel: q.sourceLabel, text: q.term })),
  ...fillInQuestions.map((q) => ({ label: `fill#${q.id}`, sourceCategory: q.sourceCategory, sourceLabel: q.sourceLabel, text: q.stem })),
  ...singleChoiceQuestions.map((q) => ({ label: `choice#${q.id}`, sourceCategory: q.sourceCategory, sourceLabel: q.sourceLabel, text: q.stem })),
  ...calculationQuestions.map((q) => ({ label: `calc#${q.id}`, sourceCategory: q.sourceCategory, sourceLabel: q.sourceLabel, text: q.question })),
  ...shortAnswerQuestions.map((q) => ({ label: `short#${q.id}`, sourceCategory: q.sourceCategory, sourceLabel: q.sourceLabel, text: q.question })),
  ...essayQuestions.map((q) => ({ label: `essay#${q.id}`, sourceCategory: q.sourceCategory, sourceLabel: q.sourceLabel, text: q.question })),
];
const validCats = new Set(Object.keys(QUESTION_SOURCE_LABELS));
const badSources = allPracticeItems.filter(
  (item) =>
    !item.sourceCategory ||
    !validCats.has(item.sourceCategory) ||
    !item.sourceLabel ||
    item.sourceLabel.trim().length < 2 ||
    /全书速记/.test(item.sourceLabel) ||
    /第\s*$/.test(item.sourceLabel)
);
assert(badSources.length === 0, '100% items have valid real sourceCategory & sourceLabel (0 全书速记 / truncated)', badSources.slice(0, 5).map((b) => `${b.label}:${b.sourceCategory}:${b.sourceLabel}`).join('; '));

const dupNumbers = allPracticeItems.filter((item) => /^\d+[.、]\s/.test(item.text));
assert(dupNumbers.length === 0, '0 items have duplicated leading numbers in stem/question');

// 5. KaTeX throwOnError Verification across all texts
const katexErrors: string[] = [];
function checkLatex(tag: string, text: string) {
  for (const m of text.matchAll(/\$\$([\s\S]*?)\$\$/g)) {
    try {
      katex.renderToString(m[1].trim(), { displayMode: true, throwOnError: true, strict: 'ignore' });
    } catch (err: any) {
      katexErrors.push(`${tag} [$$]: ${err.message}`);
    }
  }
  for (const m of text.matchAll(/\\\(([\s\S]*?)\\\)/g)) {
    try {
      katex.renderToString(m[1].trim(), { displayMode: false, throwOnError: true, strict: 'ignore' });
    } catch (err: any) {
      katexErrors.push(`${tag} [\\(]: ${err.message}`);
    }
  }
}
recitationQuestions.forEach((q) => checkLatex(`rec#${q.id}`, q.content));
homeworkQuestions.forEach((q) => checkLatex(`hw#${q.id}`, q.question + '\n' + q.answer));
terminologyQuestions.forEach((q) => checkLatex(`term#${q.id}`, q.definition));
fillInQuestions.forEach((q) => checkLatex(`fill#${q.id}`, q.stem + '\n' + (q.explanation || '')));
singleChoiceQuestions.forEach((q) => checkLatex(`choice#${q.id}`, q.stem + '\n' + q.rationale));
calculationQuestions.forEach((q) => checkLatex(`calc#${q.id}`, q.question + '\n' + q.sampleAnswer));
shortAnswerQuestions.forEach((q) => checkLatex(`short#${q.id}`, q.question + '\n' + q.sampleAnswer));
essayQuestions.forEach((q) => checkLatex(`essay#${q.id}`, q.question + '\n' + q.sampleAnswer));
assert(katexErrors.length === 0, 'All KaTeX formulas pass throwOnError: true', katexErrors.slice(0, 5).join('; '));

// 6. 100-Point Mock Exam Blueprint Assertion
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
