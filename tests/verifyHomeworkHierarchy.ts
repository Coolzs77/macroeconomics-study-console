// tests/verifyHomeworkHierarchy.ts
// Verifies 4-tier Markdown hierarchy & keyword coverage for Macroeconomics Homework Bank

import fs from 'fs';
import path from 'path';
import { homeworkQuestions } from '../src/data/homeworkData';

console.log('====================================================');
console.log('   MACROECONOMICS HOMEWORK HIERARCHY AUDIT          ');
console.log('====================================================\n');

let passed = 0;
let failed = 0;

function check(cond: boolean, label: string, detail = '') {
  if (cond) {
    console.log(`  [PASS] ${label}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${label}${detail ? ` -> ${detail}` : ''}`);
    failed++;
  }
}

check(homeworkQuestions.length === 12, 'Total homework questions count is 12', `Got ${homeworkQuestions.length}`);

const withSubheadings = homeworkQuestions.filter((q) => /\*（[一二三四五六]）[^*]+\*/.test(q.answer)).length;
check(withSubheadings === 12, 'All 12 homework questions contain emerald subheadings (*（一）...*)', `Found ${withSubheadings}/12`);

const withIndentedList = homeworkQuestions.filter((q) => /\n\s{2,}-\s+/.test(q.answer)).length;
check(withIndentedList === 12, 'All 12 homework questions contain indented child unordered bullet lists', `Found ${withIndentedList}/12`);

const withKeywords = homeworkQuestions.filter((q) => Array.isArray(q.keywords) && q.keywords.length >= 3).length;
check(withKeywords === 12, 'All 12 homework questions have >= 3 curated keywords', `Found ${withKeywords}/12`);

const withKatex = homeworkQuestions.filter((q) => q.answer.includes('$$') || q.answer.includes('\\(')).length;
check(withKatex === 12, 'All 12 homework questions render equations with KaTeX delimiters', `Found ${withKatex}/12`);

const hwCanvasSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/HomeworkCanvas.tsx'), 'utf-8');
check(hwCanvasSrc.includes('maskKeywords={isMasking}') || hwCanvasSrc.includes('maskHeadings'), 'HomeworkCanvas wires interactive masking props to MarkdownViewer');

console.log(`\nSummary: ${passed} PASSED, ${failed} FAILED`);
if (failed > 0) process.exit(1);
