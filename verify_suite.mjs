import fs from 'fs';
import path from 'path';

const ROOT_DIR = process.cwd();
let passedAssertions = 0;
let failedAssertions = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passedAssertions++;
  } else {
    console.error(`  [FAIL] ${message}`);
    failedAssertions++;
  }
}

async function runTests() {
  console.log('====================================================');
  console.log('  Macroeconomics Study Console v2.0 - QA Suite      ');
  console.log('====================================================\n');

  console.log('--- Phase 1: File Existence & Handbook Verification ---');
  const requiredFiles = [
    'src/data/types.ts',
    'src/data/chapters.ts',
    'src/data/handbookSections.ts',
    'src/data/macroeconomicsData.ts',
    'src/data/recitation.ts',
    'src/data/homeworkData.ts',
    'src/data/homework.ts',
    'src/data/terminology.ts',
    'src/data/examData.ts',
    'src/data/exam.ts',
    'src/data/keywords.ts',
    'src/data/index.ts',
    'src/services/syncService.ts',
    'src/services/annotationStorage.ts',
    'src/components/common/MarkdownViewer.tsx',
    'src/components/common/ClayQuestionNav.tsx',
    'src/components/common/ChapterSelect.tsx',
    'src/components/common/SourceSelect.tsx',
    'src/components/common/StylusOverlay.tsx',
    'src/components/Header.tsx',
    'src/components/LeftSidebar.tsx',
    'src/components/RightSidebar.tsx',
    'src/components/RecitationCanvas.tsx',
    'src/components/HomeworkCanvas.tsx',
    'src/components/PracticeCanvas.tsx',
    'src/components/PracticePaperView.tsx',
    'src/components/MockExamCanvas.tsx',
    'src/components/HandbookCanvas.tsx',
    'src/components/SyncModal.tsx',
    'src/App.tsx',
    'src/index.css',
    'public/handbook/index.html',
    'public/handbook/handbook-section.css',
    'public/handbook/handbook-themes.css',
    'public/handbook/handbook-themes.js',
    'public/handbook/handbook-annotations.css',
    'public/handbook/handbook-annotations.js',
    'src/data/handbookThemes.ts',
    'docs/宏观经济学_期末复习全书汇总.md',
  ];

  for (const file of requiredFiles) {
    assert(fs.existsSync(path.join(ROOT_DIR, file)), `File exists: ${file}`);
  }

  const sectionsDir = path.join(ROOT_DIR, 'public/handbook/sections');
  const expectedSections = [
    'intro',
    'ch1',
    'ch2',
    'ch3',
    'ch4',
    'ch5',
    'ch6',
    'ch7',
    'ch8',
    'models',
    'types',
    'review-summary',
    'review-drills',
    'past-papers',
  ];
  const sectionFiles = fs.existsSync(sectionsDir)
    ? fs.readdirSync(sectionsDir).filter((f) => f.endsWith('.html'))
    : [];
  assert(sectionFiles.length === 14, `public/handbook/sections has exactly 14 HTML files (got ${sectionFiles.length})`);
  const obsoleteCh = sectionFiles.filter((f) => /^ch(9|1[0-6])\.html$/.test(f));
  assert(obsoleteCh.length === 0, `No obsolete ch9..ch16.html files remain (${obsoleteCh.join(', ')})`);

  const annoCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-annotations.css'), 'utf-8');
  assert(
    !annoCss.includes('transition: all') &&
      !annoCss.includes('transition:all') &&
      !annoCss.includes('ease-in;') &&
      !annoCss.includes('ease-in ') &&
      !annoCss.includes('scale(0)') &&
      annoCss.includes('cubic-bezier(0.23, 1, 0.32, 1)') &&
      annoCss.includes('cubic-bezier(0.32, 0.72, 0, 1)') &&
      annoCss.includes('@media (hover: hover) and (pointer: fine)') &&
      annoCss.includes('@media (prefers-reduced-motion: reduce)') &&
      annoCss.includes('html[data-dark="true"]') &&
      annoCss.includes('html.dark'),
    'handbook-annotations.css passes /animate audit and supports both data-dark and .dark'
  );
  const annoJs = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-annotations.js'), 'utf-8');
  const idxHtmlAnno = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/index.html'), 'utf-8');
  assert(
    annoJs.includes("COURSE_ID = 'macroeconomics'") &&
      annoJs.includes("hb_text_anno_v1:") &&
      annoJs.includes('HANDBOOK_ANNO_STATE') &&
      annoJs.includes('HANDBOOK_ANNO_DRAWER_TOGGLE') &&
      idxHtmlAnno.includes('handbook-annotations.css') &&
      idxHtmlAnno.includes('handbook-annotations.js'),
    'handbook-annotations.js scopes storage key to macroeconomics and index.html wires annotation assets'
  );

  const sectionIssues = [];
  const globalHlClasses = new Set();
  const legacyClasses = ['story-box', 'example-box', 'pitfall-box', 'proof-box', 'math-box', 'volume-banner', 'pill-pitfall', 'formula-card'];
  const forbiddenFormulaStyle = /#f2fbf5|#15803d|rgba\(\s*21\s*,\s*128\s*,\s*61|class="formula-card"/i;
  let totalEqKey = 0;
  let totalEqPlain = 0;
  expectedSections.forEach((id, idx) => {
    const f = `${id}.html`;
    const fp = path.join(sectionsDir, f);
    if (!fs.existsSync(fp)) {
      sectionIssues.push(`${f}: missing`);
      return;
    }
    const html = fs.readFileSync(fp, 'utf-8');
    if (html.includes('<span class="katex-error"')) sectionIssues.push(`${f}: katex-error`);
    if (/<canvas|createElement\(['"]canvas['"]\)/.test(html)) sectionIssues.push(`${f}: legacy canvas`);
    if (forbiddenFormulaStyle.test(html)) sectionIssues.push(`${f}: legacy green formula-card style`);
    totalEqKey += (html.match(/class="eq-key"/g) || []).length;
    totalEqPlain += (html.match(/class="eq-plain"/g) || []).length;
    if (!html.includes('hb-stylus-svg')) sectionIssues.push(`${f}: missing hb-stylus-svg`);
    if (!html.includes('macro_stylus_v1:')) sectionIssues.push(`${f}: missing macro_stylus_v1 key`);
    if (!html.includes('data-hb-theme="hobonichi"')) sectionIssues.push(`${f}: missing data-hb-theme`);
    if (!html.includes('handbook-themes.css')) sectionIssues.push(`${f}: missing handbook-themes.css`);
    if (!html.includes('handbook-themes.js')) sectionIssues.push(`${f}: missing handbook-themes.js`);
    if (!html.includes('handbook-annotations.css')) sectionIssues.push(`${f}: missing handbook-annotations.css`);
    if (!html.includes('handbook-annotations.js')) sectionIssues.push(`${f}: missing handbook-annotations.js`);
    if (!html.includes(`${idx + 1} / 14`)) sectionIssues.push(`${f}: missing page ${idx + 1} / 14`);
    if (/(?:src|href)=["']https?:\/\//i.test(html)) sectionIssues.push(`${f}: external CDN link`);
    if (!html.includes('class="chapter-header"')) sectionIssues.push(`${f}: missing chapter-header`);
    if (!html.includes('class="hl-legend"')) sectionIssues.push(`${f}: missing hl-legend`);
    for (const lc of legacyClasses) {
      if (new RegExp(`class="[^"]*\\b${lc}\\b`).test(html)) sectionIssues.push(`${f}: legacy class ${lc}`);
    }
    const hlHits = html.match(/\bhl-(?:bg|fg)-(?:yellow|blue|red|green|purple|teal|orange|magenta)\b/g) || [];
    hlHits.forEach((c) => globalHlClasses.add(c));
    if (!hlHits.some((c) => c.startsWith('hl-bg-')) || !hlHits.some((c) => c.startsWith('hl-fg-'))) {
      sectionIssues.push(`${f}: missing bg/fg highlight pair`);
    }
    if (/^ch[1-8]$/.test(id)) {
      if (!html.includes('class="part-marker"')) sectionIssues.push(`${f}: missing part-marker`);
      if (id !== 'ch1' && !html.includes('class="examples-section"')) sectionIssues.push(`${f}: missing examples-section`);
    }
    for (const ad of ['诚邀学', '扫码看答案', 'QQ3201177180', '稀缺资源']) {
      if (html.includes(ad)) sectionIssues.push(`${f}: watermark/ad leak (${ad})`);
    }
  });
  assert(sectionIssues.length === 0, `All 14 handbook sections pass Style 1/SVG/KaTeX/offline/ad-free/page/two-tier formula checks (${sectionIssues.join('; ')})`);
  assert(totalEqKey === 18 && totalEqPlain === 89 && totalEqPlain > totalEqKey, `All 14 handbook sections use exact two-tier formula split (expected 18 eq-key / 89 eq-plain, got ${totalEqKey} / ${totalEqPlain})`);
  assert(globalHlClasses.size === 10, `All 10 semantic highlight classes are actively used across handbook (got ${globalHlClasses.size}: ${Array.from(globalHlClasses).sort().join(', ')})`);

  const hbCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-section.css'), 'utf-8');
  const style1Tokens = ['katex-base', '--hb-key-line', '.eq-key', '.eq-plain', '.chapter-header', '.hl-legend', '.examples-section', '.intuition-note', '.errata-note', '.hl-bg-yellow', '.hl-bg-blue', '.hl-bg-red', '.hl-bg-green', '.hl-bg-purple', '.hl-fg-blue', '.hl-fg-teal', '.hl-fg-green', '.hl-fg-orange', '.hl-fg-magenta'];
  const missingTokens = style1Tokens.filter((t) => !hbCss.includes(t));
  assert(
    missingTokens.length === 0 &&
      !forbiddenFormulaStyle.test(hbCss) &&
      hbCss.includes('data-paper="hobonichi-grid"') &&
      hbCss.includes('data-paper="warm-lined"'),
    `handbook-section.css preserves KaTeX 0.19.1, defines Style 1 + 10-color + two-tier formula tokens + merged papers, and removes green formula-card styles (missing: ${missingTokens.join(', ')})`
  );

  const imgDir = path.join(ROOT_DIR, 'public/handbook/img');
  const expectedImgs = ['circular-flow.png', 'keynesian-cross.png', 'fiscal-ad-shift.jpg', 'lras-neutrality.jpg'];
  const missingImgs = expectedImgs.filter((fn) => !fs.existsSync(path.join(imgDir, fn)));
  assert(missingImgs.length === 0, `public/handbook/img has all 4 verified diagrams (${missingImgs.join(', ')})`);

  const themesCss = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-themes.css'), 'utf-8');
  const themesCssNoPrint = themesCss.replace(/@media print\s*\{[\s\S]*$/m, '');
  assert(
    ['hobonichi', 'washi', 'minimal', 'mildliner'].every((t) => themesCss.includes(`data-hb-theme="${t}"`)) &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="hobonichi"]') &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="washi"]') &&
      themesCss.includes('html[data-dark="true"][data-hb-theme="minimal"]') &&
      themesCss.includes('#1d4ed8') && themesCss.includes('#047857') && themesCss.includes('#b91c1c') &&
      themesCss.includes('--hb-user-font-size') &&
      themesCss.includes('hobonichi-grid') &&
      themesCss.includes('warm-lined') &&
      !/--hb-bg\s*:|--hb-page\s*:|--hb-paper-pattern\s*:|--hb-font\s*:|font-family\s*:/.test(themesCssNoPrint),
    'handbook-themes.css defines all themes, dark-mode overrides, RGB minimal inks, font-size scaling, and stays strictly decoupled from paper/font variables'
  );
  const themesJs = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/handbook-themes.js'), 'utf-8');
  assert(
    themesJs.includes('applyFontSize') && themesJs.includes('study_handbook_fontsize_v1'),
    'handbook-themes.js wires applyFontSize and persists study_handbook_fontsize_v1'
  );
  const fullBookHtml = fs.readFileSync(path.join(ROOT_DIR, 'public/handbook/index.html'), 'utf-8');
  const fullBookBad = ['诚邀学', '扫码看答案', 'QQ3201177180', '稀缺资源'].filter((ad) => fullBookHtml.includes(ad));
  assert(
    fullBookBad.length === 0 &&
      !forbiddenFormulaStyle.test(fullBookHtml) &&
      fullBookHtml.includes('data-hb-theme="hobonichi"') &&
      fullBookHtml.includes('handbook-themes.css') &&
      fullBookHtml.includes('handbook-themes.js'),
    `public/handbook/index.html has zero watermark/ad leaks, zero green formula-card styles, and 5-theme wiring (${fullBookBad.join(', ')})`
  );

  const fontsDir = path.join(ROOT_DIR, 'public/handbook/fonts');
  const woffCount = fs.existsSync(fontsDir)
    ? fs.readdirSync(fontsDir).filter((f) => f.endsWith('.woff2')).length
    : 0;
  assert(woffCount >= 20, `public/handbook/fonts contains >= 20 KaTeX woff2 files (got ${woffCount})`);

  console.log('\n--- Phase 2: Architecture & Zero-Leak Guardrails ---');
  const read = (rel) => fs.readFileSync(path.join(ROOT_DIR, rel), 'utf-8');

  const headerCode = read('src/components/Header.tsx');
  assert(headerCode.includes('宏观经济学') && headerCode.includes('全本讲义') && headerCode.includes('onGoHome'), 'Header has 宏观经济学, 全本讲义 & onGoHome logo');
  assert(headerCode.includes('h-14') && !/<header[^>]*border-b/.test(headerCode), 'Header is h-14 without border-b');

  const indexCss = read('src/index.css');
  assert(indexCss.includes('.paper-canvas > header') && indexCss.includes('z-index: 40'), 'index.css enforces .paper-canvas > header { z-index: 40 }');
  assert(indexCss.includes(':not(header):not([data-portal-modal])'), 'index.css protects [data-portal-modal]');
  assert(indexCss.includes('.paper-btn') && indexCss.includes('.paper-t2-tab') && indexCss.includes('.paper-mask-m2'), 'index.css includes Scheme-1, T2, and M2 classes');

  const syncCode = read('src/services/syncService.ts');
  assert(
    syncCode.includes('dweet.cc') &&
      syncCode.includes('sha256Hex') &&
      syncCode.includes("CLOUD_NAMESPACE = 'macro_v2:'") &&
      syncCode.includes("SYNC_CODE_PREFIX = 'MACRO:'") &&
      !syncCode.includes('textdb.online'),
    'syncService uses dweet.cc + pure-JS sha256Hex + macro_v2: + MACRO:'
  );

  const studyStateCode = read('src/hooks/useStudyState.ts');
  assert(studyStateCode.includes('macro_study_state_v1') && studyStateCode.includes('didMountRef'), 'useStudyState keeps macro_study_state_v1 & didMountRef guard');

  const stylusSrc = read('src/components/common/StylusOverlay.tsx');
  assert(!/canvas\.style\.(width|height)\s*=/.test(stylusSrc) && stylusSrc.includes('16384') && stylusSrc.includes('headerLeft'), 'StylusOverlay supports L4 unified header & caps height at 16384');

  const mockSrc = read('src/components/MockExamCanvas.tsx');
  assert(!mockSrc.includes('<select') && mockSrc.includes('返回模考封面'), 'MockExamCanvas has 0 <select> and 返回模考封面 button');

  const viteCfg = read('vite.config.ts');
  assert(viteCfg.includes("base: '/macroeconomics-study-console/'"), "vite.config.ts base is '/macroeconomics-study-console/'");

  // Zero legacy leaks or native <select> across src/
  const walk = (dir) => {
    let res = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) res = res.concat(walk(full));
      else if (/\.(ts|tsx|css)$/.test(entry.name)) res.push(full);
    }
    return res;
  };
  const srcFiles = walk(path.join(ROOT_DIR, 'src'));
  const leaks = [];
  const selects = [];
  for (const f of srcFiles) {
    const txt = fs.readFileSync(f, 'utf-8');
    for (const bad of ['econ_', 'ECON:', 'IF3:', 'CENTRAL_BANKING_KEYWORDS', '计量经济学', '国际金融', 'textdb.online', 'QuestionNoteModal', 'EViewsTableCard']) {
      if (txt.includes(bad)) leaks.push(`${path.relative(ROOT_DIR, f)} -> ${bad}`);
    }
    if (/\.tsx$/.test(f) && txt.includes('<select')) {
      selects.push(path.relative(ROOT_DIR, f));
    }
  }
  assert(leaks.length === 0, `Zero legacy token leaks in src/ (${leaks.join(', ')})`);
  assert(selects.length === 0, `Zero native <select> elements in src/ (${selects.join(', ')})`);

  const md = read('docs/宏观经济学_期末复习全书汇总.md');
  assert(!md.includes('\\(') && !/==\d+==/.test(md), 'Exported MD has zero leftover \\( or ==N==');

  console.log('\n====================================================');
  console.log(`   QA Suite Finished: ${passedAssertions} PASSED, ${failedAssertions} FAILED`);
  console.log('====================================================\n');

  if (failedAssertions > 0) process.exit(1);
}

runTests();
