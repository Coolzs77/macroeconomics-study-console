// tests/verifyPracticeUI.tsx
// Comprehensive Runtime SSR Render Audit for Macroeconomics Study Console v2.0
// (Scheme-1 + T2 tabs + M2 masking + L4 unified card header + HandbookCanvas + dweet.cc Sync)

import fs from 'fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { chaptersMeta } from '../src/data/chapters';
import { recitationQuestions } from '../src/data/recitation';
import { homeworkQuestions } from '../src/data/homeworkData';
import { terminologyList } from '../src/data/terminology';
import {
  singleChoiceQuestions,
  calculationQuestions,
  fillInQuestions,
  shortAnswerQuestions,
  essayQuestions,
} from '../src/data/examData';
import { HANDBOOK_SECTIONS } from '../src/data/handbookSections';
import { PracticeCanvas } from '../src/components/PracticeCanvas';
import { RecitationCanvas } from '../src/components/RecitationCanvas';
import { HomeworkCanvas } from '../src/components/HomeworkCanvas';
import { HandbookCanvas } from '../src/components/HandbookCanvas';
import { DEFAULT_HANDBOOK_THEME, HANDBOOK_THEMES } from '../src/data/handbookThemes';
import { PAPER_THEMES } from '../src/data/appearance';
import { Header } from '../src/components/Header';
import { LeftSidebar } from '../src/components/LeftSidebar';
import { SyncModal } from '../src/components/SyncModal';
import { ClayQuestionNav } from '../src/components/common/ClayQuestionNav';
import { MarkdownViewer, MathText } from '../src/components/common/MarkdownViewer';
import { encodeSyncCode, decodeSyncCode, syncService } from '../src/services/syncService';

console.log('====================================================');
console.log('   MACROECONOMICS v2.0 - PRACTICE & UI SSR AUDIT    ');
console.log('====================================================\n');

let passCount = 0;
let failCount = 0;

function assert(cond: boolean, label: string, detail = '') {
  if (cond) {
    console.log(`  [PASS] ${label}`);
    passCount++;
  } else {
    console.error(`  [FAIL] ${label}${detail ? ` -> ${detail}` : ''}`);
    failCount++;
  }
}

// 1. ClayQuestionNav compactIcons & revealIconMode="mask"
const navHtml = renderToStaticMarkup(
  <ClayQuestionNav
    currentIndex={0}
    total={10}
    modeBadge="单选题"
    compactIcons={true}
    revealIconMode="mask"
    onPrev={() => {}}
    onNext={() => {}}
    onToggleMemorized={() => {}}
    onToggleStarred={() => {}}
    onCopy={() => {}}
    isMemorized={false}
    isStarred={false}
  />
);
assert(navHtml.includes('paper-btn-icon'), 'ClayQuestionNav renders Scheme-1 paper-btn-icon');
assert(navHtml.includes('sr-only'), 'ClayQuestionNav compactIcons hides button text via sr-only');

// 2. All 6 Practice Tabs render T2 tabs, Scheme-1 buttons, StylusOverlay, SourceSelect, ExamMode, and 直达讲义
const tabs: Array<{ id: 'terms' | 'fill' | 'choice' | 'calc' | 'short' | 'essay'; label: string }> = [
  { id: 'terms', label: '名词解释' },
  { id: 'fill', label: '填空题' },
  { id: 'choice', label: '单选题' },
  { id: 'calc', label: '计算分析' },
  { id: 'short', label: '简答题' },
  { id: 'essay', label: '论述题' },
];
for (const tab of tabs) {
  const html = renderToStaticMarkup(
    <PracticeCanvas
      terms={terminologyList}
      singleChoices={singleChoiceQuestions}
      calculations={calculationQuestions}
      fillIns={fillInQuestions}
      shortAnswers={shortAnswerQuestions}
      essays={essayQuestions}
      termMemorized={[]}
      onToggleTermMemorized={() => {}}
      activePracticeTab={tab.id}
      onOpenHandbook={() => {}}
    />
  );
  assert(html.includes('paper-t2-tab'), `PracticeCanvas [${tab.id}] renders T2 folder tab`);
  assert(html.includes('paper-btn'), `PracticeCanvas [${tab.id}] renders Scheme-1 paper-btn`);
  assert(html.includes('paper-link-handbook'), `PracticeCanvas [${tab.id}] renders borderless 直达讲义`);
  assert(html.includes('data-stylus-scope='), `PracticeCanvas [${tab.id}] mounts StylusOverlay`);
  assert(html.includes('筛选题目来源'), `PracticeCanvas [${tab.id}] renders SourceSelect`);
  assert(html.includes('考场'), `PracticeCanvas [${tab.id}] renders 考场 mode toggle`);
  assert(!html.includes('<select'), `PracticeCanvas [${tab.id}] has 0 native <select>`);
  assert(!html.includes('多选题'), `PracticeCanvas [${tab.id}] hides empty multi-choice tab`);
  assert(!html.includes('my-auto'), `PracticeCanvas [${tab.id}] avoids my-auto clipping`);
}

// 3. L4 Unified Card Header & De-AI Choice Grading + persistent wrong count
const firstChoice = singleChoiceQuestions[0];
const wrongKey = firstChoice.correctKey === 'A' ? 'B' : 'A';
const choiceAnsweredHtml = renderToStaticMarkup(
  <PracticeCanvas
    terms={terminologyList}
    singleChoices={singleChoiceQuestions}
    calculations={calculationQuestions}
    fillIns={fillInQuestions}
    shortAnswers={shortAnswerQuestions}
    essays={essayQuestions}
    termMemorized={[]}
    onToggleTermMemorized={() => {}}
    choiceAnswers={{ [firstChoice.id]: wrongKey }}
    choiceWrongCounts={{ [firstChoice.id]: 2 }}
    activePracticeTab="choice"
    currentChoiceIndex={0}
    onOpenHandbook={() => {}}
  />
);
assert(
  choiceAnsweredHtml.includes('data-grade="correct"') && choiceAnsweredHtml.includes('data-grade="wrong"'),
  'PracticeCanvas renders Scheme-1 circular data-grade badges'
);
assert(choiceAnsweredHtml.includes('错 2 次'), 'PracticeCanvas renders persistent 错 2 次 counter');
assert(choiceAnsweredHtml.includes('重做本题'), 'PracticeCanvas renders 重做本题 button for answered question');
const l4ToolbarMatch = choiceAnsweredHtml.match(/data-stylus-toolbar="true"[\s\S]*?<\/div>\s*<\/div>/);
assert(
  Boolean(l4ToolbarMatch && l4ToolbarMatch[0].includes('错 2 次') && l4ToolbarMatch[0].includes('重做本题') && l4ToolbarMatch[0].includes('批注')),
  'L4 unified card header packs 错 N 次, 重做本题, and 批注 inside one [data-stylus-toolbar="true"] row'
);

// 4. RecitationCanvas default unmasked & filterPills BEFORE ClayQuestionNav
const recHtml = renderToStaticMarkup(
  <RecitationCanvas
    questions={recitationQuestions}
    memorizedList={[]}
    starredList={[]}
    chapters={chaptersMeta}
    selectedChapterId={null}
    onSelectChapter={() => {}}
    onSelectFilter={() => {}}
    onToggleMemorized={() => {}}
    onToggleStarred={() => {}}
    onOpenHandbook={() => {}}
  />
);
assert(!recHtml.includes('data-masked="true"'), 'RecitationCanvas defaults to unmasked (0 data-masked="true")');
const recFilterIdx = recHtml.indexOf('筛选');
const recPrevIdx = recHtml.indexOf('aria-label="上一题"');
assert(recFilterIdx !== -1 && recPrevIdx !== -1 && recFilterIdx < recPrevIdx, 'RecitationCanvas places filterPills ABOVE ClayQuestionNav');
assert(recHtml.includes('paper-link-handbook'), 'RecitationCanvas renders borderless 直达讲义');

// 5. HomeworkCanvas filterPills BEFORE ClayQuestionNav
const hwHtml = renderToStaticMarkup(
  <HomeworkCanvas
    questions={homeworkQuestions}
    completedList={[]}
    starredList={[]}
    chapters={chaptersMeta}
    selectedChapterId={null}
    onSelectChapter={() => {}}
    onSelectFilter={() => {}}
    onToggleCompleted={() => {}}
    onToggleStarred={() => {}}
    onOpenHandbook={() => {}}
  />
);
const hwFilterIdx = hwHtml.indexOf('筛选');
const hwPrevIdx = hwHtml.indexOf('aria-label="上一题"');
assert(hwFilterIdx !== -1 && hwPrevIdx !== -1 && hwFilterIdx < hwPrevIdx, 'HomeworkCanvas places filterPills ABOVE ClayQuestionNav');
assert(hwHtml.includes('paper-link-handbook'), 'HomeworkCanvas renders borderless 直达讲义');

// 6. MarkdownViewer M2 masking, GFM table, KaTeX, currency safety, MathText **bold**
const mdHtml = renderToStaticMarkup(
  <MarkdownViewer
    content={`- 根据课件第1章：\t==2==\n  - *（一）核心对比*\n    - **宏观经济学**：解决**资源利用**问题，价格 $1.50/£ 与公式 \\(Y = C + I\\)。\n\n| 指标 | 定义 |\n| :--- | :--- |\n| GDP | 国内产出 |`}
    keywords={['宏观经济学', '资源利用']}
    maskKeywords={true}
    maskHeadings={true}
  />
);
assert(mdHtml.includes('paper-mask-m2'), 'MarkdownViewer renders M2 exam-blank underline masking');
assert(!mdHtml.includes('repeating-linear-gradient'), 'MarkdownViewer contains 0 diagonal-striped tape styles');
assert(mdHtml.includes('katex'), 'MarkdownViewer renders inline \\(...\\) formula via KaTeX');
assert(mdHtml.includes('$1.50/£'), 'MarkdownViewer preserves currency $1.50/£ verbatim');
assert(mdHtml.includes('<table'), 'MarkdownViewer renders GFM three-line table');

const mathTextHtml = renderToStaticMarkup(<MathText text="核心是**有效需求**且满足 \\(Y=C+I\\)" />);
assert(mathTextHtml.includes('<strong') && mathTextHtml.includes('有效需求'), 'MathText parses **bold** as <strong>');

// 7. HandbookCanvas renders 14 sections (3 volumes, PPT ch1..ch8) & SourceSelect labels
const hbHtml = renderToStaticMarkup(
  <HandbookCanvas anchor="ch4" paperTheme="ivory" fontTheme="system" />
);
assert(hbHtml.includes(`5 / ${HANDBOOK_SECTIONS.length}`), `HandbookCanvas shows 5 / ${HANDBOOK_SECTIONS.length} for ch4`);
assert(hbHtml.includes('handbook/sections/ch4.html'), 'HandbookCanvas points iframe to sectioned ch4.html');
assert(
  hbHtml.includes('aria-label="切换讲义主题"') && hbHtml.includes('主题 · 手账'),
  'HandbookCanvas renders 5-theme toolbar switcher defaulting to 手账'
);
assert(
  DEFAULT_HANDBOOK_THEME === 'hobonichi' &&
    HANDBOOK_THEMES.length === 5 &&
    ['hobonichi', 'washi', 'minimal', 'mildliner', 'classic10'].every((id) =>
      HANDBOOK_THEMES.some((t) => t.id === id)
    ),
  'HANDBOOK_THEMES exposes all 5 approved themes with hobonichi as default'
);
const hbVol3Html = renderToStaticMarkup(
  <HandbookCanvas anchor="review-summary" paperTheme="default" fontTheme="system" />
);
assert(hbVol3Html.includes('12 / 14') && hbVol3Html.includes('handbook/sections/review-summary.html'), 'HandbookCanvas renders review-summary (12 / 14)');
const hbPapersHtml = renderToStaticMarkup(
  <HandbookCanvas anchor="past-papers" paperTheme="default" fontTheme="system" />
);
assert(hbPapersHtml.includes('14 / 14') && hbPapersHtml.includes('handbook/sections/past-papers.html'), 'HandbookCanvas renders past-papers (14 / 14)');

const sourceSelectCode = fs.readFileSync('src/components/common/SourceSelect.tsx', 'utf-8');
assert(
  sourceSelectCode.includes("shortLabel: '真题'") &&
    sourceSelectCode.includes("shortLabel: '课件'") &&
    sourceSelectCode.includes("shortLabel: '讲义'") &&
    sourceSelectCode.includes("shortLabel: '教材'"),
  'SourceSelect exposes all 4 real source shortLabels (真题/课件/讲义/教材)'
);

// 8. SyncModal portal & MACRO: sync-code round-trip
const syncHtml = renderToStaticMarkup(
  <SyncModal isOpen={true} onClose={() => {}} state={{ memorized: [1, 2], starred: [3], homeworkCompleted: [1], termMemorized: [1], examHistory: [] }} onImportState={() => {}} />
);
assert(syncHtml.includes('data-portal-modal="true"'), 'SyncModal renders portal marker (SSR safe)');

const sampleState = {
  memorized: [1, 4, 9],
  starred: [2],
  homeworkCompleted: [1, 3],
  termMemorized: [5],
  practiceChoiceAnswers: { 1: 'C' as const, 2: 'A' as const },
  practiceChoiceWrongCounts: { 2: 3 },
  examHistory: [],
};
const code = encodeSyncCode(sampleState);
assert(code.startsWith('MACRO:'), 'encodeSyncCode emits MACRO: prefix');
const decoded = decodeSyncCode(code);
assert(
  Boolean(decoded && decoded.memorized?.length === 3 && decoded.practiceChoiceWrongCounts?.[2] === 3),
  'decodeSyncCode round-trips memorized & persistent wrong counts'
);
const mobileUrl = syncService.generateMobileDirectUrl(sampleState, 'demo-user');
assert(mobileUrl.includes('p=MACRO') || mobileUrl.includes('sync='), 'generateMobileDirectUrl embeds compact MACRO snapshot');

// 9. LeftSidebar shows 全本讲义 5th mode & dynamic green/rose bar (PPT ch1)
const ch1Choices = singleChoiceQuestions.filter((q) => q.chapterId === 1);
const sidebarHtml = renderToStaticMarkup(
  <LeftSidebar
    currentMode="practice"
    onSelectMode={() => {}}
    chapters={chaptersMeta}
    selectedChapterId={1}
    onSelectChapter={() => {}}
    memorizedList={[]}
    recitationQuestions={recitationQuestions}
    homeworkCompleted={[]}
    homeworkQuestions={homeworkQuestions}
    practiceProgress={{
      tabLabel: '单选题',
      isChoiceTab: true,
      items: singleChoiceQuestions,
      completedIds: ch1Choices.map((q) => q.id),
      wrongIds: [ch1Choices[0].id],
    }}
  />
);
assert(sidebarHtml.includes('全本讲义'), 'LeftSidebar mounts 5th mode 全本讲义');
assert(sidebarHtml.includes('bg-rose-500') && sidebarHtml.includes('bg-emerald-500'), 'LeftSidebar splits progress bar into green/rose');

assert(
  PAPER_THEMES.length === 9 &&
    PAPER_THEMES.some((p) => p.id === 'hobonichi-grid' && p.name === 'ほぼ日方格') &&
    PAPER_THEMES.some((p) => p.id === 'warm-lined' && p.name === '暖纸横线'),
  `PAPER_THEMES merges deduplicated warm stationery papers to 9 distinct textures (got ${PAPER_THEMES.length})`
);
const hbFsHtml = renderToStaticMarkup(
  <HandbookCanvas anchor="ch1" paperTheme="hobonichi-grid" fontTheme="system" fontSize={20} />
);
assert(hbFsHtml.includes('切换讲义主题') && hbFsHtml.includes('<iframe'), 'HandbookCanvas accepts fontSize prop and hobonichi-grid paper');
assert(hbFsHtml.includes('aria-label="打开划词批注清单"') && hbFsHtml.includes('划词'), 'HandbookCanvas renders text-annotation drawer button');
const headerMenuCheck = renderToStaticMarkup(
  <Header
    currentMode="handbook"
    onChangeMode={() => {}}
    isDark={false}
    onToggleDark={() => {}}
    onOpenSync={() => {}}
    syncStatus={{ state: 'idle', statusText: '本地', lastSyncedAt: null }}
    onChangePaperTheme={() => {}}
    onChangeFontTheme={() => {}}
    onChangeFontSize={() => {}}
    paperTheme="hobonichi-grid"
    fontTheme="system"
    fontSize={18}
  />
);
assert(headerMenuCheck.includes('纸张与字体设置'), 'Header renders appearance menu trigger');

console.log('\n====================================================');
console.log(`   PRACTICE UI AUDIT: ${passCount} PASSED, ${failCount} FAILED`);
console.log('====================================================\n');

if (failCount > 0) process.exit(1);
