// tests/verifyHomeworkHierarchy.ts
// Verifies 4-tier Markdown hierarchy, KaTeX formulas & M2 masking for Macroeconomics Homework Bank

import fs from 'fs';
import path from 'path';
import { homeworkQuestions } from '../src/data/homeworkData';

console.log('====================================================');
console.log('   MACROECONOMICS HOMEWORK HIERARCHY AUDIT v2.0     ');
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

check(homeworkQuestions.length === 14, 'Total homework questions count is 14', `Got ${homeworkQuestions.length}`);

const withSubheadings = homeworkQuestions.filter((q) => /\*（[一二三四五六]）[^*]+\*/.test(q.answer)).length;
check(withSubheadings === 14, 'All 14 homework questions contain emerald subheadings (*（一）...*)', `Found ${withSubheadings}/14`);

const withIndentedList = homeworkQuestions.filter((q) => /\n\s{2,}-\s+/.test(q.answer)).length;
check(withIndentedList === 14, 'All 14 homework questions contain indented child unordered bullet lists', `Found ${withIndentedList}/14`);

const withKeywords = homeworkQuestions.filter((q) => Array.isArray(q.keywords) && q.keywords.length >= 3).length;
check(withKeywords === 14, 'All 14 homework questions have >= 3 curated keywords', `Found ${withKeywords}/14`);

const withKatex = homeworkQuestions.filter((q) => q.answer.includes('$$') || q.answer.includes('\\(')).length;
check(withKatex === 14, 'All 14 homework questions render equations with KaTeX delimiters', `Found ${withKatex}/14`);

const hwCanvasSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/HomeworkCanvas.tsx'), 'utf-8');
check(hwCanvasSrc.includes('maskKeywords={isMasking}') || hwCanvasSrc.includes('maskHeadings'), 'HomeworkCanvas wires interactive masking props to MarkdownViewer');
check(hwCanvasSrc.includes('compactIcons={true}'), 'HomeworkCanvas uses compactIcons={true} ClayQuestionNav');
check(hwCanvasSrc.includes('paper-link-handbook'), 'HomeworkCanvas uses borderless Scheme-1 直达讲义 link');

console.log(`\nSummary: ${passed} PASSED, ${failed} FAILED`);
if (failed > 0) process.exit(1);
