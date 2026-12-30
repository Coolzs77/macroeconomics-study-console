import fs from 'fs';
import path from 'path';
import katex from 'katex';
import { chaptersMeta } from '../src/data/chapters';
import { HANDBOOK_SECTIONS, HandbookSectionMeta } from '../src/data/handbookSections';
import { recitationQuestions } from '../src/data/recitation';
import { homeworkQuestions } from '../src/data/homeworkData';
import { terminologyQuestions } from '../src/data/terminology';
import {
  fillInQuestions,
  singleChoiceQuestions,
  calculationQuestions,
  shortAnswerQuestions,
  essayQuestions,
} from '../src/data/examData';

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, 'public', 'handbook');
const SECTIONS_DIR = path.join(OUT_DIR, 'sections');
const FONTS_DIR = path.join(OUT_DIR, 'fonts');
const IMG_DIR = path.join(OUT_DIR, 'img');
const STANDALONE_DIR = 'E:\\Downloads\\文档类\\第二学位\\宏观经济学';
const STANDALONE_FILE = path.join(STANDALONE_DIR, '宏观经济学_复习总结与精编讲义.html');

const PPT_COVERAGE_NOTE: Record<number, string> = {
  1: '课堂第 1 章 PPTX（48 页）+ 复习讲义/真题',
  2: '课堂第 2 章 PPTX（95 页）+ 马工程第 9 章 + 复习讲义/真题',
  3: '课堂第 3 章 PPTX（83 页）+ 马工程第 10 章 + 复习讲义/真题',
  4: '课堂第 4 章 PPTX（131 页）+ 马工程第 11 章 + 复习讲义/真题',
  5: '课堂第 5 章 PPTX（109 页）+ 马工程第 16 章 + 复习讲义/真题',
  6: '课堂第 6 章 PPTX（74 页）+ 马工程第 12 章 + 复习讲义/真题',
  7: '老师 PPT 未覆盖（据马工程第 13 章 + 蜂考 + 西农真题补齐）',
  8: '老师 PPT 未覆盖（据马工程第 14–15 章 + 蜂考 + 西农真题补齐）',
};

const CHAPTER_TO_MARX: Record<number, string> = {
  1: '课程导论（补充）',
  2: '马工程第 9 章',
  3: '马工程第 10 章',
  4: '马工程第 11 章',
  5: '马工程第 16 章',
  6: '马工程第 12 章',
  7: '马工程第 13 章',
  8: '马工程第 14–15 章',
};

const DIAGRAM_FILES: Record<string, string> = {
  'circular-flow.png': 'image/png',
  'keynesian-cross.png': 'image/png',
  'fiscal-ad-shift.jpg': 'image/jpeg',
  'lras-neutrality.jpg': 'image/jpeg',
};

type ImgResolver = (filename: string) => string;

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * 10-color semantic highlighting rules for Macroeconomics (Style 1 · 计量精粹 10 色法则).
 * Applied strictly on escaped plain-text segments outside KaTeX, <code>, <a>, and existing spans.
 * Sorted longest-phrase-first to prevent partial-word collisions.
 */
const MACRO_HL_RULES: Array<[string, string]> = [
  // 1. hl-bg-red: 否定词 / 易错红线 / 原资料勘误
  ['原资料勘误', 'hl-bg-red'],
  ['重点勘误', 'hl-bg-red'],
  ['不存在挤出效应', 'hl-bg-red'],
  ['不计入当年 GDP', 'hl-bg-red'],
  ['不计入 GDP', 'hl-bg-red'],
  ['不包含进口品', 'hl-bg-red'],
  ['不含进口品', 'hl-bg-red'],
  ['不包括购买新建住房', 'hl-bg-red'],
  ['不计入宏观投资', 'hl-bg-red'],
  ['不可转嫁', 'hl-bg-red'],
  ['不改变长期增速', 'hl-bg-red'],
  ['漏印利率', 'hl-bg-red'],
  ['印刷模糊', 'hl-bg-red'],
  ['不计入', 'hl-bg-red'],
  ['易错点', 'hl-bg-red'],
  ['剔除', 'hl-bg-red'],
  ['误写', 'hl-bg-red'],
  ['误印', 'hl-bg-red'],
  ['误得', 'hl-bg-red'],
  ['漏写', 'hl-bg-red'],

  // 2. hl-bg-yellow: 必背结论 / 核心得分词
  ['平衡预算乘数', 'hl-bg-yellow'],
  ['流动性陷阱', 'hl-bg-yellow'],
  ['自动稳定器', 'hl-bg-yellow'],
  ['黄金律水平', 'hl-bg-yellow'],
  ['长期货币中性', 'hl-bg-yellow'],
  ['充分就业产出', 'hl-bg-yellow'],
  ['自然失业率', 'hl-bg-yellow'],
  ['挤出效应', 'hl-bg-yellow'],
  ['节俭悖论', 'hl-bg-yellow'],
  ['货币中性', 'hl-bg-yellow'],
  ['最终产品', 'hl-bg-yellow'],
  ['市场价值', 'hl-bg-yellow'],
  ['国土原则', 'hl-bg-yellow'],
  ['国民原则', 'hl-bg-yellow'],
  ['均衡产出', 'hl-bg-yellow'],
  ['恒等闭合', 'hl-bg-yellow'],
  ['避免重复计算', 'hl-bg-yellow'],
  ['高估', 'hl-bg-yellow'],

  // 3. hl-bg-blue: 核心概念 / 模型与术语名
  ['蒙代尔-弗莱明模型', 'hl-bg-blue'],
  ['GDP 平减指数', 'hl-bg-blue'],
  ['GDP平减指数', 'hl-bg-blue'],
  ['个人可支配收入', 'hl-bg-blue'],
  ['国内生产总值', 'hl-bg-blue'],
  ['国内生产净值', 'hl-bg-blue'],
  ['消费者价格指数', 'hl-bg-blue'],
  ['生产者价格指数', 'hl-bg-blue'],
  ['边际消费倾向', 'hl-bg-blue'],
  ['边际储蓄倾向', 'hl-bg-blue'],
  ['法定准备金率', 'hl-bg-blue'],
  ['公开市场业务', 'hl-bg-blue'],
  ['菲利普斯曲线', 'hl-bg-blue'],
  ['总需求曲线', 'hl-bg-blue'],
  ['总供给曲线', 'hl-bg-blue'],
  ['IS-LM 模型', 'hl-bg-blue'],
  ['IS-LM模型', 'hl-bg-blue'],
  ['AD-AS 模型', 'hl-bg-blue'],
  ['AD-AS模型', 'hl-bg-blue'],
  ['索洛模型', 'hl-bg-blue'],
  ['潜在 GDP', 'hl-bg-blue'],
  ['名义 GDP', 'hl-bg-blue'],
  ['实际 GDP', 'hl-bg-blue'],
  ['通货膨胀', 'hl-bg-blue'],
  ['通货紧缩', 'hl-bg-blue'],
  ['流动性偏好', 'hl-bg-blue'],
  ['凯恩斯交叉图', 'hl-bg-blue'],
  ['国民收入', 'hl-bg-blue'],
  ['个人收入', 'hl-bg-blue'],
  ['基础货币', 'hl-bg-blue'],
  ['货币乘数', 'hl-bg-blue'],
  ['奥肯定律', 'hl-bg-blue'],
  ['托宾 q', 'hl-bg-blue'],
  ['失业率', 'hl-bg-blue'],
  ['PPI', 'hl-bg-blue'],
  ['CPI', 'hl-bg-blue'],

  // 4. hl-bg-green: 核心公式结论 / 核算口径
  ['支出法核算', 'hl-bg-green'],
  ['收入法公式', 'hl-bg-green'],
  ['收入法核算', 'hl-bg-green'],
  ['核心公式', 'hl-bg-green'],
  ['比例税支出乘数', 'hl-bg-green'],
  ['乘数效应', 'hl-bg-green'],
  ['增值法', 'hl-bg-green'],

  // 5. hl-bg-purple: 最终数值 / 参考答案标记
  ['参考答案', 'hl-bg-purple'],
  ['唯一数值解', 'hl-bg-purple'],
  ['含参通解', 'hl-bg-purple'],
  ['均衡解', 'hl-bg-purple'],

  // 6. hl-fg-blue: 学派 / 假说 / 定理与方法名
  ['实际经济周期理论', 'hl-fg-blue'],
  ['乘数-加速数模型', 'hl-fg-blue'],
  ['康德拉季耶夫周期', 'hl-fg-blue'],
  ['生命周期假说', 'hl-fg-blue'],
  ['永久收入假说', 'hl-fg-blue'],
  ['流动偏好理论', 'hl-fg-blue'],
  ['可贷资金理论', 'hl-fg-blue'],
  ['朱格拉周期', 'hl-fg-blue'],
  ['基钦周期', 'hl-fg-blue'],
  ['拉氏指数', 'hl-fg-blue'],
  ['帕氏指数', 'hl-fg-blue'],
  ['古典学派', 'hl-fg-blue'],
  ['凯恩斯效应', 'hl-fg-blue'],
  ['财富效应', 'hl-fg-blue'],
  ['利率效应', 'hl-fg-blue'],
  ['汇率效应', 'hl-fg-blue'],
  ['菜单成本', 'hl-fg-blue'],

  // 7. hl-fg-teal: 核心变量 / 基本要素
  ['政府转移支付', 'hl-fg-teal'],
  ['国外净要素收入', 'hl-fg-teal'],
  ['固定资产投资', 'hl-fg-teal'],
  ['非意愿存货', 'hl-fg-teal'],
  ['超额准备金', 'hl-fg-teal'],
  ['预防性动机', 'hl-fg-teal'],
  ['投机性动机', 'hl-fg-teal'],
  ['交易性动机', 'hl-fg-teal'],
  ['存货投资', 'hl-fg-teal'],
  ['政府购买', 'hl-fg-teal'],
  ['净出口', 'hl-fg-teal'],
  ['劳动力', 'hl-fg-teal'],
  ['折旧', 'hl-fg-teal'],
  ['间接税', 'hl-fg-teal'],
  ['直接税', 'hl-fg-teal'],

  // 8. hl-fg-green: 成立条件 / 关键边界值 / 政策方向
  ['充分就业状态', 'hl-fg-green'],
  ['完全弹性', 'hl-fg-green'],
  ['财政越有效', 'hl-fg-green'],
  ['货币越有效', 'hl-fg-green'],
  ['固定汇率', 'hl-fg-green'],
  ['浮动汇率', 'hl-fg-green'],
  ['当期价格', 'hl-fg-green'],
  ['基期不变价格', 'hl-fg-green'],
  ['固定篮子', 'hl-fg-green'],
  ['变动篮子', 'hl-fg-green'],

  // 9. hl-fg-orange: 逻辑机制 / 传导链条 / 曲线移动与单调性
  ['向右下方倾斜', 'hl-fg-orange'],
  ['向右上方倾斜', 'hl-fg-orange'],
  ['向左上方移动', 'hl-fg-orange'],
  ['向右移动', 'hl-fg-orange'],
  ['双向反馈', 'hl-fg-orange'],
  ['替代效应', 'hl-fg-orange'],
  ['反向变动', 'hl-fg-orange'],
  ['正相关', 'hl-fg-orange'],
  ['负相关', 'hl-fg-orange'],
  ['右移', 'hl-fg-orange'],
  ['左移', 'hl-fg-orange'],

  // 10. hl-fg-magenta: 易混概念对比辨析
  ['流量而非存量', 'hl-fg-magenta'],
  ['摩擦性失业', 'hl-fg-magenta'],
  ['结构性失业', 'hl-fg-magenta'],
  ['周期性失业', 'hl-fg-magenta'],
  ['季节性失业', 'hl-fg-magenta'],
  ['隐蔽性失业', 'hl-fg-magenta'],
  ['自愿失业', 'hl-fg-magenta'],
  ['中间产品', 'hl-fg-magenta'],
  ['总投资', 'hl-fg-magenta'],
  ['净投资', 'hl-fg-magenta'],
  ['存量', 'hl-fg-magenta'],
  ['流量', 'hl-fg-magenta'],
].sort((a, b) => b[0].length - a[0].length);

const MACRO_HL_MAP = new Map<string, string>(MACRO_HL_RULES);
const MACRO_HL_REGEX = new RegExp(
  MACRO_HL_RULES.map(([phrase]) => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'g'
);

/**
 * Apply 10-color semantic highlighting to already-escaped HTML fragments,
 * skipping tags, entities, and placeholder tokens. Deduplicates hits per block.
 */
function applyMacroHighlights(html: string): string {
  const seen = new Set<string>();
  const parts = html.split(/(<[^>]+>|\u0000HB_\d+\u0000)/g);
  return parts
    .map((seg) => {
      if (!seg || seg.startsWith('<') || seg.startsWith('\u0000HB_')) return seg;
      return seg.replace(MACRO_HL_REGEX, (match) => {
        if (seen.has(match)) return match;
        const cls = MACRO_HL_MAP.get(match);
        if (!cls) return match;
        seen.add(match);
        return `<span class="${cls}">${match}</span>`;
      });
    })
    .join('');
}

function renderHlLegend(): string {
  return `<details class="hl-legend">
  <summary>十色语义高亮图例（点击展开）</summary>
  <div class="hl-legend-grid">
    <div class="hl-legend-item"><span class="hl-bg-yellow">明黄底</span> 必背结论 / 核心得分词</div>
    <div class="hl-legend-item"><span class="hl-bg-blue">天蓝底</span> 核心概念 / 模型与术语名</div>
    <div class="hl-legend-item"><span class="hl-bg-red">浅红底</span> 否定词 / 易错红线 / 勘误</div>
    <div class="hl-legend-item"><span class="hl-eq-box-chip">细框公式</span> 核心必背公式（其余公式素颜居中）</div>
    <div class="hl-legend-item"><span class="hl-bg-purple">淡紫底</span> 例题答案与最终数值</div>
    <div class="hl-legend-item"><span class="hl-fg-blue">蓝色字</span> 学派 / 假说 / 周期与效应</div>
    <div class="hl-legend-item"><span class="hl-fg-teal">青绿字</span> 核心变量 / 基本要素</div>
    <div class="hl-legend-item"><span class="hl-fg-green">翠绿字</span> 成立条件 / 边界与汇率制</div>
    <div class="hl-legend-item"><span class="hl-fg-orange">橙色字</span> 传导机制 / 移动方向</div>
    <div class="hl-legend-item"><span class="hl-fg-magenta">玫红字</span> 易混概念对比辨析</div>
  </div>
</details>`;
}

const KEY_MACRO_TEX_NORMALIZED = new Set<string>(
  [
    // ch2 (3)
    'GDP = C + I + G + NX = C + I + G + (X - M)',
    '\\text{GDP平减指数} = \\frac{\\text{名义GDP}}{\\text{实际GDP}} \\times 100',
    'u = \\frac{\\text{失业人数}}{\\text{劳动力总人数}} \\times 100\\%',
    // ch3 (4)
    'Y^* = \\frac{\\alpha + I + G - \\beta T_0 + \\beta TR}{1 - \\beta(1 - t)}',
    'k_I = k_G = \\frac{1}{1 - \\beta}',
    'k_B = k_G + k_T = \\frac{1}{1 - \\beta} - \\frac{\\beta}{1 - \\beta} = 1',
    'Y^* = \\frac{\\alpha + I + G + X_0 - M_0 - \\beta T_0 + \\beta TR}{1 - \\beta + \\gamma}',
    // ch4 (2)
    'r = \\frac{\\alpha + e}{d} - \\frac{1 - \\beta}{d}Y',
    'r = -\\frac{m}{h} + \\frac{k}{h}Y',
    // ch5 (2)
    'k_m = \\frac{1 + r_c}{r_d + r_e + r_c}, \\quad M = k_m \\cdot H',
    "k_G' = \\frac{dY}{dG} = \\frac{h\\alpha}{h + kd\\alpha} = \\frac{\\alpha}{1 + \\frac{kd}{h}\\alpha}, \\qquad k_m' = \\frac{dY}{d(M/P)} = \\frac{d\\alpha}{h + kd\\alpha}",
    // ch6 (1)
    'N_d\\!\\left(\\frac{W}{P}\\right) = N_s\\!\\left(\\frac{W}{P}\\right) \\implies N = N_f, \\; Y = Y_f',
    // ch7 (2)
    '\\frac{Y - Y^*}{Y^*} = -\\alpha (u - u^*)',
    '\\pi = \\pi^e - \\varepsilon (u - u^*)',
    // ch8 (3)
    '\\frac{\\Delta Y}{Y} = \\frac{\\Delta A}{A} + \\alpha \\frac{\\Delta K}{K} + (1 - \\alpha)\\frac{\\Delta L}{L}',
    's f(k^*) = (n + \\delta)k^*',
    'MPK = n + \\delta',
  ].map((s) => s.replace(/\s+/g, ''))
);

function isKeyMacroFormula(tex: string): boolean {
  return KEY_MACRO_TEX_NORMALIZED.has(tex.replace(/\s+/g, ''));
}

function wrapDisplayFormula(rendered: string, isKey: boolean): string {
  const cls = isKey ? 'eq-key' : 'eq-plain';
  return `<div class="${cls}"><div class="eq-main">${rendered}</div></div>`;
}

/**
 * Render inline **bold**, *italic*, `code`, \(inline math\), and $$display math$$ statically via KaTeX.
 * Strictly zero external requests, throwOnError: true.
 */
function renderInline(raw: string, enableHighlight = true, allowKeyFormula = false): string {
  if (!raw) return '';
  const parts: string[] = [];
  const token = (html: string) => {
    const idx = parts.length;
    parts.push(html);
    return `\u0000HB_${idx}\u0000`;
  };

  // 1. Display math $$...$$
  let work = raw.replace(/\$\$([\s\S]*?)\$\$/g, (_m, tex: string) => {
    const cleanTex = tex.trim();
    const rendered = katex.renderToString(cleanTex, {
      displayMode: true,
      throwOnError: true,
      output: 'html',
      strict: 'ignore',
    });
    return token(wrapDisplayFormula(rendered, allowKeyFormula && isKeyMacroFormula(cleanTex)));
  });

  // 2. Inline math \(...\)
  work = work.replace(/\\\(([\s\S]*?)\\\)/g, (_m, tex: string) => {
    const rendered = katex.renderToString(tex.trim(), {
      displayMode: false,
      throwOnError: true,
      output: 'html',
      strict: 'ignore',
    });
    return token(rendered);
  });

  // 3. Inline code `...`
  work = work.replace(/`([^`]+)`/g, (_m, code: string) => token(`<code>${escapeHtml(code)}</code>`));

  // 4. Escape remaining HTML
  work = escapeHtml(work);

  // 5. Bold **...**
  work = work.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  // 6. Italic *...*
  work = work.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

  // 7. Apply disciplined 10-color semantic highlighting outside tags & math tokens
  if (enableHighlight) {
    work = applyMacroHighlights(work);
  }

  // 8. Restore tokens
  return work.replace(/\u0000HB_(\d+)\u0000/g, (_m, idx: string) => parts[Number(idx)]);
}

function renderMarkdownBlock(mdRaw: string, allowKeyFormula = false): string {
  const cleaned = mdRaw.replace(/\t==\d+==/g, '').replace(/==\d+==/g, '').replace(/\r\n/g, '\n');
  const lines = cleaned.split('\n');
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Standalone display math block
    if (/^\$\$[\s\S]+\$\$$/.test(trimmed)) {
      const tex = trimmed.slice(2, -2).trim();
      const rendered = katex.renderToString(tex, {
        displayMode: true,
        throwOnError: true,
        output: 'html',
        strict: 'ignore',
      });
      out.push(wrapDisplayFormula(rendered, allowKeyFormula && isKeyMacroFormula(tex)));
      i++;
      continue;
    }

    // GFM pipe table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\s*\|[\s:|-]+\|/.test(lines[i + 1])) {
      const headers = trimmed
        .split('|')
        .slice(1, -1)
        .map((c) => renderInline(c.trim(), false));
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cols = lines[i]
          .trim()
          .split('|')
          .slice(1, -1)
          .map((c) => renderInline(c.trim(), true));
        rows.push(cols);
        i++;
      }
      out.push('<div class="table-wrap"><table class="spec-table"><thead><tr>');
      out.push(headers.map((h) => `<th>${h}</th>`).join(''));
      out.push('</tr></thead><tbody>');
      for (const r of rows) {
        out.push(`<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`);
      }
      out.push('</tbody></table></div>');
      continue;
    }

    // Tier-4 source intro line
    if (/^-\s*根据/.test(trimmed)) {
      const body = trimmed.replace(/^-\s*/, '');
      out.push(`<p class="rec-source-lead">${renderInline(body, true, allowKeyFormula)}</p>`);
      i++;
      continue;
    }

    // Tier-1 emerald subheading: `  - *（一）...*`
    const subMatch = trimmed.match(/^-\s*\*([^*]+)\*$/);
    if (subMatch) {
      out.push(`<h5 class="rec-subhead">${renderInline(subMatch[1], false)}</h5>`);
      i++;
      continue;
    }

    // Unordered list items
    if (/^-\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^-\s+/, '');
        if (/^\*[^*]+\*$/.test(itemText) || /^根据/.test(itemText)) break;
        items.push(`<li>${renderInline(itemText, true, allowKeyFormula)}</li>`);
        i++;
      }
      if (items.length > 0) {
        out.push(`<ul class="clean-list">${items.join('')}</ul>`);
        continue;
      }
    }

    // Ordered list items
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^\d+\.\s+/, '');
        items.push(`<li>${renderInline(itemText, true, allowKeyFormula)}</li>`);
        i++;
      }
      out.push(`<ol class="clean-list">${items.join('')}</ol>`);
      continue;
    }

    // Fallback paragraph
    out.push(`<p>${renderInline(trimmed, true, allowKeyFormula)}</p>`);
    i++;
  }

  return out.join('\n');
}

function renderDiagramFigure(filename: string, caption: string, resolveImg: ImgResolver): string {
  const src = resolveImg(filename);
  return `<figure class="img-wrap">
  <img src="${src}" alt="${escapeHtml(caption)}" loading="lazy" />
  <figcaption class="img-caption">${escapeHtml(caption)}</figcaption>
</figure>`;
}

function renderInlineMath(tex: string): string {
  return katex.renderToString(tex, {
    displayMode: false,
    throwOnError: true,
    output: 'html',
    strict: 'ignore',
  });
}

function renderDisplayMath(tex: string, isKey = false): string {
  const rendered = katex.renderToString(tex, {
    displayMode: true,
    throwOnError: true,
    output: 'html',
    strict: 'ignore',
  });
  return wrapDisplayFormula(rendered, isKey);
}

function sourceBadgeHtml(cat?: string): string {
  if (cat === 'past_exam') return '<span class="tag-src tag-src-past">西农历年原题</span>';
  if (cat === 'review_guide') return '<span class="tag-src tag-src-review">复习总结高频</span>';
  if (cat === 'course_ppt') return '<span class="tag-src tag-src-ppt">课堂课件</span>';
  return '<span class="tag-src">教材/蜂考</span>';
}

function buildIntroSection(): string {
  const chRows = chaptersMeta
    .map((ch) => {
      const chNum = ch.id;
      const srcDesc = PPT_COVERAGE_NOTE[chNum] || '马工程教材 + 复习讲义/真题';
      const marxRef = CHAPTER_TO_MARX[chNum] || '';
      const hwCnt = homeworkQuestions.filter((h) => h.chapterId === chNum).length;
      const scCnt = singleChoiceQuestions.filter((q) => q.chapterId === chNum).length;
      const termCnt = terminologyQuestions.filter((t) => t.chapterId === chNum).length;
      return `<tr>
        <td><strong>${escapeHtml(ch.title)}</strong></td>
        <td>${escapeHtml(marxRef)}</td>
        <td>${escapeHtml(srcDesc)}</td>
        <td>${ch.totalQuestions} 速记 / ${hwCnt} 例题 / ${termCnt} 名解 / ${scCnt} 单选</td>
      </tr>`;
    })
    .join('\n');

  const totalItems =
    recitationQuestions.length +
    homeworkQuestions.length +
    terminologyQuestions.length +
    fillInQuestions.length +
    singleChoiceQuestions.length +
    calculationQuestions.length +
    shortAnswerQuestions.length +
    essayQuestions.length;

  return `
<header class="chapter-header" id="intro">
  <div class="chapter-kicker">导读 · Course Overview</div>
  <h1 class="chapter-title">卷首导读：课堂 PPT 主线、资料来源与复习路径</h1>
  <p class="chapter-lead">本讲义采用<span class="hl-bg-blue">舒展纸感版式 + 十色语义高亮法则</span>编排，汇总五份真实课程资料：第 1–6 章对齐姜雅莉老师授课 PPT，第 7–8 章按马工程教材与真题考纲补齐。</p>
  <nav class="chapter-outline" aria-label="本节结构">
    <a href="#intro-sources">五源资料口径</a>
    <a href="#intro-map">章节与题量对照</a>
    <a href="#intro-structure">全书三卷结构</a>
  </nav>
</header>

${renderHlLegend()}

<div class="part-marker"><span>第一部分 · 资料口径与复习路线</span></div>

<section class="chapter-sec" id="intro-sources">
  <div class="sec-head"><span class="sec-num">00.1</span><h2>五份真实课程资料口径说明</h2></div>
  <ol class="clean-list">
    <li><strong>课堂去重分章课件（第 1–6 章，共 540 页）</strong>：源自课迹 40 份按周次纯图 PPTX（第 2–15 周），经 MD5 精确去重（−79 页）与 dHash/MSE 动画帧合并（−35 帧）后保留 540 页，<strong>第 1–6 章命名与顺序严格对齐姜雅莉老师授课 PPT</strong>。</li>
    <li><strong>马工程《西方经济学（下册）（第 2 版）》</strong>：概念定义校对基准，并补齐老师 PPT 未覆盖的 <strong>第 7–8 章</strong>（失业/通胀/经济周期、经济增长与开放宏观）。</li>
    <li><strong>《宏观经济学【蜂考突击课】》</strong>：66 页原生文本层复习资料，补充${renderInline('奥肯定律、菲利普斯曲线、索洛模型')}与开放宏观常见计算套路。</li>
    <li><strong>《宏观经济学重点知识点超全整理》DOCX</strong>：提取核心概念辨析、计算模型与 4 张高清核验配图（已${renderInline('剔除')}含文字笔误的配图 <code>image19.jpeg</code>）。</li>
    <li><strong>81 页《第一部分 复习总结》PDF</strong>：涵盖西北农林科技大学历年原题高频名词解释、知识点思维导图归纳、分章练习、2 套带${renderInline('参考答案')}模拟试卷（试卷一、二）以及 4 套本科期末真题（2016–17 A、2018–19 A、2020–21 A、2025–26 A）。原卷${renderInline('误印')}与缺漏已在各题旁明确勘误。</li>
  </ol>
</section>

<section class="chapter-sec" id="intro-map">
  <div class="sec-head"><span class="sec-num">00.2</span><h2>章节顺序、教材对应与控制台题量</h2></div>
  <div class="table-wrap">
    <table class="spec-table">
      <thead>
        <tr>
          <th style="width:28%">本讲义章节（PPT 顺序）</th>
          <th style="width:16%">对应马工程课本</th>
          <th style="width:30%">覆盖资料来源</th>
          <th style="width:26%">控制台联动题量</th>
        </tr>
      </thead>
      <tbody>
        ${chRows}
      </tbody>
    </table>
  </div>
</section>

<section class="chapter-sec" id="intro-structure">
  <div class="sec-head"><span class="sec-num">00.3</span><h2>全书三卷结构与使用说明</h2></div>
  <div class="cover-summary-card">
    <div class="cover-toc-title">全书三卷结构与推荐复习顺序</div>
    <div class="cover-toc-grid">
      <div><strong>第一卷（第 1–8 章）</strong><br/>第 1–6 章紧跟课堂 PPT，第 7–8 章按真题考纲补齐；每章均拆分为「正文精讲」与「本章例题与术语精讲」两部分，嵌入 4 幅核验示意图。</div>
      <div><strong>第二卷（专题 A–B）</strong><br/>高频必背公式总表、四大传导链条、五张对比三线表及 6 大题型 100 分参考作答模板。</div>
      <div><strong>第三卷（复习总结与西农真题）</strong><br/>精编 44 条名词解释总表、分章高频精练、模拟卷一/二与 4 套西农真题全解及勘误表。</div>
      <div><strong>离线批注与自测说明</strong><br/>右下角「✎ 批注」采用纯矢量 SVG 覆盖层，笔迹仅存本机浏览器；所有公式为本地预渲染 KaTeX，零外链依赖。</div>
    </div>
  </div>
  <aside class="intuition-note" data-label="题库统计">
    当前题库合计 <strong>${totalItems}</strong> 条学习条目：${recitationQuestions.length} 条速记、${homeworkQuestions.length} 道例题、${terminologyQuestions.length} 道名词解释、${fillInQuestions.length} 道填空、${singleChoiceQuestions.length} 道单选、${calculationQuestions.length} 道计算分析、${shortAnswerQuestions.length} 道简答、${essayQuestions.length} 道综合论述。
  </aside>
</section>`;
}

function buildModelsSection(): string {
  const tableCards = [
    { id: 'tbl-micro-macro', recId: 1, num: 'A.3', title: '表 1：微观经济学 vs 宏观经济学' },
    { id: 'tbl-cpi-deflator', recId: 8, num: 'A.4', title: '表 2：CPI vs GDP 平减指数' },
    { id: 'tbl-lm-regions', recId: 21, num: 'A.5', title: '表 3：LM 曲线三区域与政策有效性' },
    { id: 'tbl-policy-mix', recId: 29, num: 'A.6', title: '表 4：财政政策与货币政策四种混合搭配' },
    { id: 'tbl-mf-regime', recId: 40, num: 'A.7', title: '表 5：蒙代尔-弗莱明模型（固定 vs 浮动汇率）' },
  ]
    .map((item) => {
      const rec = recitationQuestions.find((r) => r.id === item.recId);
      const body = rec ? renderMarkdownBlock(rec.content) : '';
      return `<section class="chapter-sec" id="${item.id}"><div class="sec-head"><span class="sec-num">${item.num}</span><h2>${escapeHtml(item.title)}</h2></div>${body}</section>`;
    })
    .join('\n');

  return `
<header class="chapter-header" id="models">
  <div class="chapter-kicker">第二卷 · 专题 A</div>
  <h1 class="chapter-title">专题 A：核心公式、传导链与对比三线表速查</h1>
  <p class="chapter-lead">集中汇总高频必背公式、四大宏观政策传导骨架与五张跨章对比三线表，考前快速串联 ${renderInline('IS-LM 模型')}、${renderInline('AD-AS 模型')} 与 ${renderInline('蒙代尔-弗莱明模型')}。</p>
  <nav class="chapter-outline" aria-label="本节结构">
    <a href="#model-chains">四大传导链</a>
    <a href="#model-formulas">公式总表</a>
    <a href="#tbl-micro-macro">表1 微观/宏观</a>
    <a href="#tbl-cpi-deflator">表2 CPI/平减</a>
    <a href="#tbl-lm-regions">表3 LM三区域</a>
    <a href="#tbl-policy-mix">表4 政策搭配</a>
    <a href="#tbl-mf-regime">表5 蒙代尔-弗莱明</a>
  </nav>
</header>

${renderHlLegend()}

<div class="part-marker"><span>核心速查 · 传导链与三线表</span></div>

<section class="chapter-sec" id="model-chains">
  <div class="sec-head"><span class="sec-num">A.1</span><h2>四大核心传导链条（考场大题得分骨架）</h2></div>
  <ol class="clean-list">
    <li><strong>货币政策传导</strong>：${renderInline('\\(M \\uparrow \\Rightarrow r \\downarrow \\Rightarrow I \\uparrow \\Rightarrow Y \\uparrow\\)')}</li>
    <li><strong>财政<span class="hl-bg-yellow">挤出效应</span></strong>：${renderInline('\\(G \\uparrow \\Rightarrow Y \\uparrow \\Rightarrow L_1 \\uparrow \\Rightarrow r \\uparrow \\Rightarrow I \\downarrow\\)')}</li>
    <li><strong>AD <span class="hl-fg-blue">利率效应</span>（<span class="hl-fg-blue">凯恩斯效应</span>）</strong>：${renderInline('\\(P \\uparrow \\Rightarrow M/P \\downarrow \\Rightarrow r \\uparrow \\Rightarrow I \\downarrow \\Rightarrow Y \\downarrow\\)')}</li>
    <li><strong><span class="hl-fg-green">浮动汇率</span>货币扩张（蒙代尔-弗莱明）</strong>：${renderInline('\\(M \\uparrow \\Rightarrow r \\downarrow \\Rightarrow \\text{资本流出、本币贬值} \\Rightarrow NX \\uparrow \\Rightarrow Y \\uparrow\\)')}</li>
  </ol>
</section>

<section class="chapter-sec" id="model-formulas">
  <div class="sec-head"><span class="sec-num">A.2</span><h2>高频必背公式总表</h2></div>
  <div class="table-wrap">
    <table class="spec-table">
      <thead><tr><th style="width:28%">模块 / 概念</th><th style="width:44%">核心公式</th><th style="width:28%">易错提示</th></tr></thead>
      <tbody>
        <tr><td>支出法 GDP</td><td>${renderInline('\\(GDP = C + I + G + (X - M)\\)')}</td><td>${renderInline('新建住房计入 I，政府转移支付不计入 G')}</td></tr>
        <tr><td>GDP 平减指数</td><td>${renderInline('\\(\\frac{\\text{名义GDP}}{\\text{实际GDP}} \\times 100\\)')}</td><td>基期平减指数恒为 100</td></tr>
        <tr><td>三部门定量税乘数</td><td>${renderInline('\\(k_G = \\frac{1}{1-\\beta},\\; k_T = -\\frac{\\beta}{1-\\beta},\\; k_B = 1\\)')}</td><td>${renderInline('比例税分母改为 \\(1-\\beta(1-t)\\)')}</td></tr>
        <tr><td>IS / LM 方程</td><td>${renderInline('\\(r = \\frac{\\alpha+e}{d}-\\frac{1-\\beta}{d}Y,\\; r = -\\frac{m}{h}+\\frac{k}{h}Y\\)')}</td><td>${renderInline('IS 越陡、LM 越平，财政越有效')}</td></tr>
        <tr><td>IS-LM 政策乘数</td><td>${renderInline('\\(k_G\' = \\frac{h\\alpha}{h+kd\\alpha},\\; k_m\' = \\frac{d\\alpha}{h+kd\\alpha}\\)')}</td><td>${renderInline('此处 \\(\\alpha=\\frac{1}{1-b(1-t)}\\)，区别于货币创造乘数')}</td></tr>
        <tr><td>托宾 q 与债券价格</td><td>${renderInline('\\(q = \\frac{\\text{股票市场价值}}{\\text{资本重置成本}},\\; P_B = \\frac{\\text{年收益}}{r}\\)')}</td><td>${renderInline('\\(q>1\\) 新建投资；利率与债价反向变动')}</td></tr>
        <tr><td>完整货币乘数</td><td>${renderInline('\\(k_m = \\frac{1+r_c}{r_d+r_e+r_c},\\; M = k_m H\\)')}</td><td>${renderInline('分母别漏现金漏损率与超额准备金')}</td></tr>
        <tr><td>奥肯定律</td><td>${renderInline('\\(\\frac{Y-Y^*}{Y^*} = -\\alpha(u-u^*)\\)')}</td><td>失业率高 1%，产出低约 2%</td></tr>
        <tr><td>附加预期菲利普斯</td><td>${renderInline('\\(\\pi = \\pi^e - \\varepsilon(u-u^*)\\)')}</td><td>${renderInline('长期垂直于自然失业率')}</td></tr>
        <tr><td>索洛稳态与黄金律</td><td>${renderInline('\\(sf(k^*)=(n+\\delta)k^*,\\; MPK=n+\\delta\\)')}</td><td>${renderInline('提高 s 仅提水平，不改变长期增速')}</td></tr>
      </tbody>
    </table>
  </div>
</section>

${tableCards}`;
}

function buildTypesSection(): string {
  const calcDemos = calculationQuestions
    .slice(0, 3)
    .map(
      (c, i) =>
        `<article class="example-item">
          <div class="ex-header">
            <span class="ex-badge">示范 ${i + 1} · ${c.totalPoints} 分</span>
            <h3>${escapeHtml(c.title || `计算 ${c.id}`)}</h3>
          </div>
          <p class="ex-stem">${renderInline(c.question)}</p>
          <aside class="intuition-note" data-label="来源">${escapeHtml(c.sourceLabel || '')}</aside>
          <div class="ex-solution">${renderMarkdownBlock(c.sampleAnswer)}</div>
        </article>`
    )
    .join('\n');

  return `
<header class="chapter-header" id="types">
  <div class="chapter-kicker">第二卷 · 专题 B</div>
  <h1 class="chapter-title">专题 B：6 大题型解题模板与避坑指南</h1>
  <p class="chapter-lead">对齐西农本科《宏观经济学》期末 100 分参考配比，明确每类题型的规范作答骨架与常见失分点。</p>
  <nav class="chapter-outline" aria-label="本节结构">
    <a href="#types-blueprint">100 分题型配比</a>
    <a href="#types-demos">高频计算分步示范</a>
  </nav>
</header>

${renderHlLegend()}

<div class="part-marker"><span>第一部分 · 题型配比与得分模板</span></div>

<section class="chapter-sec" id="types-blueprint">
  <div class="sec-head"><span class="sec-num">B.1</span><h2>6 大题型分值结构与作答模板</h2></div>
  <div class="table-wrap">
    <table class="spec-table">
      <thead><tr><th style="width:20%">题型</th><th style="width:18%">参考分值</th><th>得分要点与作答模板</th></tr></thead>
      <tbody>
        <tr id="type-term"><td><strong>一、名词解释</strong></td><td>5 × 3 = 15 分</td><td>按「<strong>定义 + 核心原则/公式 + 关键特征</strong>」三句话作答，写出英文缩写或公式（如 MPC、IS、MEC）。</td></tr>
        <tr id="type-fill"><td><strong>二、填空题</strong></td><td>10 × 1 = 10 分</td><td>${renderInline('紧扣核心概念关键词（如国土原则、周期性失业、平衡预算乘数 1、流动性陷阱、自然失业率）。')}</td></tr>
        <tr id="type-choice"><td><strong>三、单项选择题</strong></td><td>10 × 1 = 10 分</td><td>${renderInline('重点辨析「计入/不计入 GDP」「IS vs LM 移动方向」「CPI vs GDP 平减指数」「固定汇率 vs 浮动汇率政策效果」。')}</td></tr>
        <tr id="type-calc"><td><strong>四、计算分析题</strong></td><td>2 × 10 = 20 分</td><td>按「<strong>写出原始公式 → 代入已知条件 → 中间方程化简 → 标注单位与结论</strong>」四步拿满步骤分。</td></tr>
        <tr id="type-short"><td><strong>五、简答题</strong></td><td>6+6+6+7 = 25 分</td><td>采用「1. 2. 3.」分点编号，先亮结论再补机理，对比类题目建议列表格或对称句式。</td></tr>
        <tr id="type-essay"><td><strong>六、综合论述题</strong></td><td>1 × 20 = 20 分</td><td>严格按四维结构作答：<strong>理论框架（4分）→ 传导机制（8分）→ 情景/现实应用（6分）→ 政策结论（2分）</strong>。</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="examples-section" id="types-demos">
  <div class="part-marker examples-marker"><span>第二部分 · 高频计算题分步示范（精选 3 题）</span></div>
  ${calcDemos}
</section>`;
}

function buildReviewSummarySection(): string {
  const termByChapter = chaptersMeta
    .map((ch) => {
      const list = terminologyQuestions.filter((t) => t.chapterId === ch.id);
      if (list.length === 0) return '';
      const rows = list
        .map(
          (t) => `<tr>
            <td><strong>${renderInline(t.term, false)}</strong><br/>${sourceBadgeHtml(t.sourceCategory)}</td>
            <td>${renderInline(t.definition)}${
              t.functionOrFeature
                ? `<div class="rec-source-lead" style="margin-top:4px !important;">要点：${renderInline(t.functionOrFeature)}</div>`
                : ''
            }</td>
          </tr>`
        )
        .join('\n');
      return `<h3 class="sec-inline-h" style="margin:24px 0 8px;color:var(--hb-accent);">${escapeHtml(ch.title)}（${list.length} 条）</h3>
      <div class="table-wrap">
        <table class="spec-table">
          <thead><tr><th style="width:28%">术语与来源</th><th>规范定义与得分要点</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
    })
    .join('\n');

  const extraRecs = recitationQuestions
    .filter((r) => r.id >= 41)
    .map((r) => {
      const cleanTitle = r.title.replace(/\s*[（(][^()（）]*(?:p\d|马工程|蜂考|讲义|PDF)[^()（）]*[）)]\s*$/, '').trim();
      return `<div class="rec-topic" id="rs-rec-${r.id}">
        <h4 class="rec-topic-title">${r.id}. ${escapeHtml(cleanTitle)}</h4>
        ${renderMarkdownBlock(r.content)}
      </div>`;
    })
    .join('\n');

  return `
<header class="chapter-header" id="review-summary">
  <div class="chapter-kicker">第三卷 · 第一部分</div>
  <h1 class="chapter-title">复习总结：44 条名词解释总表、核心归纳与原资料勘误</h1>
  <p class="chapter-lead">依据 81 页《第一部分 复习总结》PDF、《重点知识点超全整理》DOCX 与课堂课件去重整合，已清除原始扫描件中的水印、广告与二维码提示，并对错字和原答案数学错误逐条勘误。</p>
  <nav class="chapter-outline" aria-label="本节结构">
    <a href="#rs-terms">44 条名词解释</a>
    <a href="#rs-qa">核心概念脉络</a>
    <a href="#rs-extra">补充速记 #41–#${recitationQuestions.length}</a>
    <a href="#rs-errata">原资料勘误清单</a>
  </nav>
</header>

${renderHlLegend()}

<div class="part-marker"><span>第三卷 · 复习总结与勘误核对</span></div>

<section class="chapter-sec" id="rs-terms">
  <div class="sec-head"><span class="sec-num">总.1</span><h2>全书名词解释总表（${terminologyQuestions.length} 条，标红为西农历年原题）</h2></div>
  ${termByChapter}
</section>

<section class="chapter-sec" id="rs-qa">
  <div class="sec-head"><span class="sec-num">总.2</span><h2>核心概念脉络与高频问答精编（P05–P18 梳理）</h2></div>

  <details class="derivation" open>
    <summary><span>1. 国民收入五大核算指标换算链（马工程第 9 章）</span></summary>
    <div class="derivation-body">
      ${renderDisplayMath('\\text{GDP} - \\text{折旧} = \\text{NDP} \\;\\xrightarrow{-\\text{间接税}-\\text{企业转移支付}+\\text{政府补助}}\\; \\text{NI} \\;\\xrightarrow{-\\text{未分配利润}-\\text{公司所得税}-\\text{社保}+\\text{转移支付}+\\text{利息}}\\; \\text{PI} \\;\\xrightarrow{-\\text{个人所得税}-\\text{非税支出}}\\; \\text{DPI}', true)}
      <ul class="clean-list">
        <li>${renderInline('易错点：\\(\\text{GNP} = \\text{GDP} + \\text{NFP}\\)（本国要素在国外收入减外国要素在本国收入）；股票债券买卖、二手房转让、政府转移支付均不计入当年 GDP。')}</li>
      </ul>
    </div>
  </details>

  <details class="derivation" open>
    <summary><span>2. 简单收入决定、节俭悖论与托宾 q（马工程第 10–11 章）</span></summary>
    <div class="derivation-body">
      <ul class="clean-list">
        <li>${renderInline('三部门/四部门代数符号口诀：税收 \\(T\\) 与转移支付 \\(Tr\\) 放入可支配收入 \\(Y_d = Y - T + Tr\\) 括号内，再乘边际消费倾向 \\(b\\)；而 \\(G\\) 与净出口 \\(NX = X - M\\) 直接加到总支出项中。')}</li>
        <li>${renderInline('节俭悖论：短期总需求不足时，全社会同时增加储蓄会减少消费支出，通过乘数效应导致均衡国民收入下降，最终总储蓄反而可能不变甚至减少。')}</li>
        <li>${renderInline('托宾 q 理论：\\(q = \\frac{\\text{企业股票市场价值}}{\\text{资本重置成本}}\\)；当 \\(q > 1\\) 时，企业增加新投资有利可图。')}</li>
        <li>${renderInline('IS-LM 政策斜率规律：IS 越陡、LM 越平，挤出效应越小，财政越有效；IS 越平、LM 越陡，货币越有效。')}</li>
      </ul>
    </div>
  </details>

  <details class="derivation" open>
    <summary><span>3. AD 三大效应、通货紧缩与经济周期三学派（马工程第 12–13 章）</span></summary>
    <div class="derivation-body">
      <ul class="clean-list">
        <li>${renderInline('AD 向右下方倾斜三大效应：财富效应（实际余额效应）、利率效应（凯恩斯效应）、国际贸易效应（汇率效应）。')}</li>
        <li>${renderInline('经济周期按长度分类：基钦周期（短周期，约 3–4 年，存货变动驱动）；朱格拉周期（中周期，约 9–10 年，设备投资驱动）；康德拉季耶夫周期（长周期，约 50–60 年，重大技术创新驱动；注：原复习 PDF 第 17 页误写“全过程 140 年包括两个半长周期”，应记住单个长波约 50–60 年）。')}</li>
        <li>${renderInline('三大周期解释视角：乘数-加速数模型（内生投资波动）、政治/货币周期理论（政策与货币冲击）、实际经济周期理论（RBC，外生技术进步冲击）。')}</li>
      </ul>
    </div>
  </details>
</section>

<section class="chapter-sec" id="rs-extra">
  <div class="sec-head"><span class="sec-num">总.3</span><h2>新增高频补充速记卡片（#41–#${recitationQuestions.length}）</h2></div>
  ${extraRecs}
</section>

<section class="chapter-sec" id="rs-errata">
  <div class="sec-head"><span class="sec-num">总.4</span><h2>原资料勘误清单一览（复习避坑必看）</h2></div>
  <aside class="errata-note" data-label="勘误说明">
    以下错误均已通过代数重算与教材核对验证，对应题卡与真题解析内均已同步修正。
  </aside>
  <div class="table-wrap">
    <table class="spec-table">
      <thead><tr><th style="width:24%">原始位置</th><th style="width:36%">原文印误 / 疏漏</th><th style="width:40%">核对后正确结论</th></tr></thead>
      <tbody>
        <tr><td>模拟卷二 计算题 2（P60）</td><td>${renderInline('净出口漏减 \\(-0.04Y\\)，误得 \\(Y=2000-5000r,\\; Y^*=1500,\\; r^*=10\\%\\)')}</td><td>${renderInline('正确 IS：\\(0.44Y=800-2000r\\)；均衡解：\\(Y^*\\approx 1436.17,\\; r^*\\approx 8.40\\%\\)')}</td></tr>
        <tr><td>2020–21 A 卷 名解 1（P75）</td><td>${renderInline('误印为「移动稳定器」')}</td><td>${renderInline('应为财政制度「自动稳定器」')}</td></tr>
        <tr><td>2020–21 A 卷 计算 2（P78）</td><td>${renderInline('扫描识别易把 \\(P=2, M=90\\) 误读为 \\(D=2, M=9D\\)')}</td><td>${renderInline('按原题 \\(P=2, M=90\\) 求解，见真题卷精解')}</td></tr>
        <tr><td>2016–17 A 卷 计算 1/2（P70）</td><td>${renderInline('#1 题干漏印利率 \\(r\\)，#2(3) 漏印 AS 方程')}</td><td>${renderInline('已如实标注缺参，给出含参通解')}</td></tr>
        <tr><td>超全整理 DOCX（P287）</td><td>${renderInline('写 MPC 与乘数呈「反比关系」')}</td><td>${renderInline('应为正相关：\\(k=\\frac{1}{1-\\text{MPC}}\\)，MPC 越大乘数越大')}</td></tr>
        <tr><td>超全整理 DOCX（image19）</td><td>${renderInline('配图标注「LM 曲线向外移动」')}</td><td>${renderInline('已剔除该配图，货币紧缩应为 LM 向左上方移动')}</td></tr>
        <tr><td>复习 PDF（P35–37）</td><td>${renderInline('AD 斜率 \\(|dP/dY|\\) 方向文字写反')}</td><td>已在速记 #45 修正</td></tr>
      </tbody>
    </table>
  </div>
</section>`;
}

function buildReviewDrillsSection(): string {
  const choiceBlocks = chaptersMeta
    .map((ch) => {
      const items = singleChoiceQuestions.filter((q) => q.chapterId === ch.id);
      if (items.length === 0) return '';
      const cards = items
        .map(
          (sc) => `<div class="drill-card">
            <p class="exam-q"><strong>单选 ${sc.id}.</strong> ${sourceBadgeHtml(sc.sourceCategory)} ${renderInline(sc.stem)}</p>
            <div class="mcq-options-lines">
              <span class="mcq-opt-line">A. ${renderInline(sc.options.A)}</span>
              <span class="mcq-opt-line">B. ${renderInline(sc.options.B)}</span>
              <span class="mcq-opt-line">C. ${renderInline(sc.options.C)}</span>
              <span class="mcq-opt-line">D. ${renderInline(sc.options.D)}</span>
            </div>
            <div class="ans-block"><strong>答案：${sc.correctKey}</strong> ｜ ${renderInline(sc.rationale)}</div>
          </div>`
        )
        .join('\n');
      return `<h3 class="sec-inline-h" style="margin:24px 0 8px;color:var(--hb-accent);">${escapeHtml(ch.title)}（${items.length} 题）</h3>${cards}`;
    })
    .join('\n');

  const fillRows = fillInQuestions
    .map(
      (f) => `<tr>
        <td style="width:8%"><strong>${f.id}</strong></td>
        <td style="width:58%">${sourceBadgeHtml(f.sourceCategory)} ${renderInline(f.stem)}</td>
        <td style="width:34%"><span class="hl-bg-purple">${f.answers.map((a) => renderInline(a, false)).join('；')}</span>${
          f.explanation ? `<div class="rec-source-lead" style="margin-top:4px !important;">${renderInline(f.explanation)}</div>` : ''
        }</td>
      </tr>`
    )
    .join('\n');

  const shortCards = shortAnswerQuestions
    .map(
      (sa) => `<div class="drill-card">
        <p class="exam-q"><strong>简答 ${sa.id}${sa.title ? '：' + escapeHtml(sa.title) : ''}</strong> ${sourceBadgeHtml(sa.sourceCategory)}（${sa.totalPoints} 分）</p>
        <p>${renderInline(sa.question)}</p>
        <div class="ans-block">${renderMarkdownBlock(sa.sampleAnswer)}</div>
      </div>`
    )
    .join('\n');

  const calcCards = calculationQuestions
    .filter((c) => c.id >= 11)
    .map(
      (c) => `<article class="example-item">
        <div class="ex-header">
          <span class="ex-badge">新增计算 ${c.id} · ${c.totalPoints} 分</span>
          <h3>${escapeHtml(c.title || '')}</h3>
        </div>
        <p class="ex-stem">${renderInline(c.question)}</p>
        <aside class="intuition-note" data-label="来源">${escapeHtml(c.sourceLabel || '')}</aside>
        <div class="ex-solution">${renderMarkdownBlock(c.sampleAnswer)}</div>
      </article>`
    )
    .join('\n');

  return `
<header class="chapter-header" id="review-drills">
  <div class="chapter-kicker">第三卷 · 第二部分</div>
  <h1 class="chapter-title">分章高频单选、填空、简答与新增计算精练</h1>
  <p class="chapter-lead">汇总控制台全量 ${singleChoiceQuestions.length} 道单选、${fillInQuestions.length} 道填空、${shortAnswerQuestions.length} 道简答及新增计算 #11–#${calculationQuestions.length}。推荐先在「专项练习 → 整卷 + 考场」闭卷自测，再来本页对照复盘。</p>
  <nav class="chapter-outline" aria-label="本节结构">
    <a href="#drill-choice">单项选择 (${singleChoiceQuestions.length})</a>
    <a href="#drill-fill">高频填空 (${fillInQuestions.length})</a>
    <a href="#drill-short">核心简答 (${shortAnswerQuestions.length})</a>
    <a href="#drill-calc">新增计算</a>
  </nav>
</header>

${renderHlLegend()}

<div class="part-marker"><span>第一部分 · 客观与简答精练</span></div>

<section class="chapter-sec" id="drill-choice">
  <div class="sec-head"><span class="sec-num">练.1</span><h2>分章单项选择题精练（共 ${singleChoiceQuestions.length} 题）</h2></div>
  ${choiceBlocks}
</section>

<section class="chapter-sec" id="drill-fill">
  <div class="sec-head"><span class="sec-num">练.2</span><h2>高频填空题速刷表（共 ${fillInQuestions.length} 题）</h2></div>
  <div class="table-wrap">
    <table class="spec-table">
      <thead><tr><th>题号</th><th>题干</th><th>参考答案与简析</th></tr></thead>
      <tbody>${fillRows}</tbody>
    </table>
  </div>
</section>

<section class="chapter-sec" id="drill-short">
  <div class="sec-head"><span class="sec-num">练.3</span><h2>核心简答题精编（共 ${shortAnswerQuestions.length} 题）</h2></div>
  ${shortCards}
</section>

<section class="examples-section" id="drill-calc">
  <div class="part-marker examples-marker"><span>第二部分 · 复习讲义与真题新增计算精解（#11–#${calculationQuestions.length}）</span></div>
  ${calcCards}
</section>`;
}

function buildPastPapersSection(): string {
  return `
<header class="chapter-header" id="past-papers">
  <div class="chapter-kicker">第三卷 · 第三部分</div>
  <h1 class="chapter-title">期末模拟卷一/二与西农本科真题全解</h1>
  <p class="chapter-lead">完整收录 2 套带答案模拟试卷及 4 套西北农林科技大学本科期末真题（2016–17 A、2018–19 A、2020–21 A、2025–26 A），原卷漏印与${renderInline('原资料勘误')}均如实标红提示。</p>
  <nav class="chapter-outline" aria-label="卷面导航">
    <a href="#paper-sim1">模拟卷一</a>
    <a href="#paper-sim2">模拟卷二（重点勘误）</a>
    <a href="#paper-2016">2016–17 A卷</a>
    <a href="#paper-2018">2018–19 A卷</a>
    <a href="#paper-2020">2020–21 A卷</a>
    <a href="#paper-2025">2025–26 A卷</a>
  </nav>
</header>

${renderHlLegend()}

<div class="part-marker"><span>真题与模拟卷 · 逐卷精解</span></div>

<section class="chapter-sec" id="paper-sim1">
  <div class="sec-head"><span class="sec-num">卷.1</span><h2>西北农林科技大学本科《宏观经济学》模拟试卷一</h2></div>
  <p>${renderInline('**一、名词解释（每题 3 分）**：1. GDP；2. 均衡产出；3. 资本积累的“黄金律水平”；4. 流动性偏好；5. 通货膨胀（规范定义见「')} <a href="./review-summary.html#rs-terms">复习总结 → 名词解释总表</a>」）。</p>
  <p>${renderInline('**二、客观题高频易错点提示**：灵活偏好曲线接近水平（流动性陷阱）时利率微动即导致货币需求大幅变动；IS 左下方且 LM 左上方意味着 \\(I > S\\) 且 \\(L < M\\)；生命周期假说下，预期退休后每年多得 1 万元会在 T 年后余生均匀平滑消费；平衡预算及挤出效应需结合斜率判断。')}</p>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 1 · 10 分</span><h3>国民收入核算五指标求解</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(GDP=4800,\\; I=800,\\; I_{\\text{net}}=300,\\; C=3000,\\; G=960,\\; BS=30\\)')}（亿美元）。</p>
    ${renderDisplayMath('\\text{折旧} = 800 - 300 = 500 \\implies NDP = 4800 - 500 = 4300')}
    ${renderDisplayMath('NX = GDP - C - I - G = 4800 - 3000 - 800 - 960 = 40')}
    <div class="ans-block">${renderDisplayMath('T = BS + G = 30 + 960 = 990,\\quad Y_d = 4300 - 990 = 3310,\\quad S = Y_d - C = 310')}</div>
  </article>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 2 · 10 分</span><h3>两部门 IS-LM 联合均衡</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(C=100+0.8Y,\\; I=150-6r,\\; m=150,\\; L=0.2Y-4r\\)')}（亿美元）。</p>
    ${renderDisplayMath('IS: Y = 1250 - 30r,\\qquad LM: Y = 750 + 20r')}
    <div class="ans-block">${renderDisplayMath('1250 - 30r = 750 + 20r \\implies r^* = 10\\%,\\quad Y^* = 950\\text{（亿美元）}')}</div>
  </article>
  <p>${renderInline('**五/六、简答与论述要点**：GNP（国民原则）与 GDP（国土原则）区别；恶性通胀下“坐出租车比公交划算”在于持有现金贬值的机会成本极高；央行七大货币政策工具（控制发行、对政府贷款、公开市场业务、法定准备金率、再贴现率、选择性信用管制、直接信用管制）。')}</p>
</section>

<section class="chapter-sec paper-divider" id="paper-sim2">
  <div class="sec-head"><span class="sec-num">卷.2</span><h2>西北农林科技大学本科《宏观经济学》模拟试卷二</h2></div>
  <p>${renderInline('**一、名词解释（每题 3 分）**：1. 预防性动机；2. 边际消费倾向；3. 充分就业预算盈余；4. 总需求；5. 周期性失业。')}</p>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 1 · 10 分</span><h3>劳动力参与率与失业率</h3></div>
    <p class="ex-stem">工作年龄人口 1.9 亿，就业 1.2 亿，失业求职 0.1 亿，不愿工作 0.45 亿（其余为非劳动力）。</p>
    <div class="ans-block">${renderDisplayMath('LF = 1.2 + 0.1 = 1.3\\text{（亿）},\\quad LFPR = \\frac{1.3}{1.9}\\approx 68.42\\%,\\quad u = \\frac{0.1}{1.3}\\approx 7.69\\%')}</div>
  </article>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 2 · 10 分 · 重点勘误</span><h3>四部门 IS-LM 均衡</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(C=300+0.8Y_d,\\; I=200-1500r,\\; NX=100-0.04Y-500r,\\; L=0.5Y+200-2000r,\\; G=200,\\; t=0.25,\\; M=750,\\; P=1\\)')}。</p>
    <aside class="errata-note" data-label="原资料勘误">${renderInline('PDF 第 60 页参考答案列式时漏写了净出口中的 \\(-0.04Y\\)，误得出 \\(IS: Y=2000-5000r,\\; r^*=10\\%,\\; Y^*=1500\\)。严格代数计算如下：')}</aside>
    ${renderDisplayMath('Y = 300 + 0.8(0.75Y) + 200 - 1500r + 200 + 100 - 0.04Y - 500r \\implies 0.44Y = 800 - 2000r')}
    ${renderDisplayMath('LM: 750 = 0.5Y + 200 - 2000r \\implies 0.5Y - 2000r = 550')}
    <div class="ans-block">${renderDisplayMath('\\text{两式相减：} 0.94Y = 1350 \\implies Y^* \\approx 1436.17,\\quad r^* = \\frac{0.5Y^* - 550}{2000} \\approx 8.40\\%')}</div>
  </article>
  <p>${renderInline('**五/六、简答与论述要点**：IS-LM 刻画产品市场与货币市场双向反馈（利率连接产品投资，收入连接货币交易需求）；政府稳定经济的四大关联目标（充分就业、物价稳定、持续均衡增长、国际收支平衡）。')}</p>
</section>

<section class="chapter-sec paper-divider" id="paper-2016">
  <div class="sec-head"><span class="sec-num">真.1</span><h2>2016–2017 学年第 2 学期《宏观经济学》A 卷</h2></div>
  <p>${renderInline('**一、名词解释**：边际消费倾向、法定准备金率、经济增长、挤出效应、公开市场业务。')}</p>
  <p>${renderInline('**二–四、选判与简答要点**：DPI = 570 − 90 = 480；净税收增 10 亿美元使 IS 左移 \\(10\\times|k_T|\\)；基础货币 = 流通中现金 + 银行在央行准备金；菜单成本指重印价目表的费用；政府购买与转移支付等量反向变动时收入增加（因 \\(k_G > k_{Tr}\\)）；IS-LM 交点不一定是充分就业收入；库存增加和出口计入当年 GDP，买债券和救济金不计入。')}</p>
  <aside class="errata-note" data-label="原卷缺参说明">
    <ul class="clean-list" style="margin:4px 0 0;">
      <li>${renderInline('**计算 1**：原扫描卷给出 \\(C=100+0.8Y_d,\\; I=200-25r,\\; G=50,\\; T=20+0.25Y\\)，漏印利率 \\(r\\) 数值。含参通解为 \\(Y=\\frac{334-25r}{0.4}=835-62.5r\\)，比例税支出乘数 \\(k=\\frac{1}{1-0.8(1-0.25)}=2.5\\)。')}</li>
      <li>${renderInline('**计算 2**：原扫描卷给出 \\(C=300+0.8Y,\\; I=200-1500r,\\; P=2\\)，但漏印货币需求 \\(L\\)、货币供给 \\(M\\)、政府支出 \\(G\\) 及第 (3) 问总供给 AS 方程，无法给出唯一数值解。')}</li>
    </ul>
  </aside>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 3</span><h3>名义 GDP、GDP 平减指数与实际 GDP 增长率（基年 1978 年）</h3></div>
    <p class="ex-stem">${renderInline('1999 年：名义 GDP = 65948.32，平减指数 = 632.54%；2000 年：名义 GDP = 87654.63，平减指数 = 784.26%。')}</p>
    ${renderDisplayMath('\\text{平减指数增速} = \\frac{784.26 - 632.54}{632.54} \\approx 23.99\\%,\\qquad \\text{名义 GDP 增速} = \\frac{87654.63 - 65948.32}{65948.32} \\approx 32.91\\%')}
    ${renderDisplayMath('RGDP_{1999} = \\frac{65948.32}{6.3254} \\approx 10425.95,\\qquad RGDP_{2000} = \\frac{87654.63}{7.8426} \\approx 11176.73')}
    <div class="ans-block">${renderDisplayMath('\\text{实际 GDP 增速} = \\frac{11176.73 - 10425.95}{10425.95} \\approx 7.20\\%')}</div>
  </article>
</section>

<section class="chapter-sec paper-divider" id="paper-2018">
  <div class="sec-head"><span class="sec-num">真.2</span><h2>2018–2019 学年第 2 学期《宏观经济学》A 卷</h2></div>
  <p>${renderInline('**一、名词解释**：财政制度的自动稳定器、乘数效应、边际消费倾向递减规律、菲利普斯曲线、国内生产总值（GDP）。')}</p>
  <p>${renderInline('**二–四、客观与简答要点**：判断关键点——自然失业率**包含**摩擦性失业与结构性失业（F）；LM 越陡财政效果越小（F）；圣诞季繁荣属季节波动不是经济周期（T）；CPI 含进口消费品但范围窄于 GDP 平减指数（F）。简答核心：企业公车计入投资而发补贴给个人买车计入消费；买本国货增 GDP，买进口货计入 C 同时减 NX 对 GDP 净影响为 0；减税直接右移 IS 不直接改变货币供给；公开市场传导环节 \\(OM \\to H \\to M \\to r \\to I \\to AD\\) 及其干扰因素（超额准备金、流动性陷阱、投资利率弹性小、时滞）。')}</p>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 1 · 12 分</span><h3>垂直 IS 曲线无挤出效应（反直觉陷阱）</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(L=0.20Y-10r,\\; M/P=200,\\; C=60+0.8Y_d,\\; T=100,\\; I=150,\\; G=100\\)')}（亿美元）。</p>
    ${renderDisplayMath('IS: Y = 60 + 0.8(Y - 100) + 150 + 100 \\implies Y = 1150\\quad (\\text{垂直线})')}
    ${renderDisplayMath('LM: 0.2Y - 10r = 200 \\implies Y = 1000 + 50r \\implies r^* = 3\\%')}
    <div class="ans-block">${renderInline('\\(\\Delta G = +20\\) 后，\\(Y_1 = 1150 + \\frac{20}{0.2} = 1250\\)（增加 100），\\(r_1 = 5\\%\\)（上升 2 个百分点），但由于投资 \\(I=150\\) 不含利率项（\\(d=0\\)），\\(\\Delta I = 0\\)，不存在挤出效应。')}</div>
  </article>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 2 · 12 分</span><h3>三部门四类乘数与政策缺口填补</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(C=100+0.8Y_d,\\; I=50,\\; G=200,\\; Tr=62.5,\\; T=250\\)')}（亿美元），目标 ${renderInline('\\(Y_f=1200\\)')}。</p>
    ${renderDisplayMath('Y^* = \\frac{100 + 0.8(62.5 - 250) + 50 + 200}{1 - 0.8} = \\frac{200}{0.2} = 1000')}
    <div class="ans-block">${renderDisplayMath('k_I = k_G = 5,\\quad k_{Tr} = 4,\\quad k_T = -4 \\implies \\Delta G = \\frac{200}{5} = 40,\\quad \\Delta T = \\frac{200}{-4} = -50')}</div>
  </article>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 3 · 6 分</span><h3>劳动力与失业率</h3></div>
    <p class="ex-stem">同模拟卷二计算题 1：${renderInline('\\(LF = 1.3\\text{ 亿},\\; LFPR \\approx 68.42\\%,\\; u \\approx 7.69\\%\\)')}。</p>
  </article>
</section>

<section class="chapter-sec paper-divider" id="paper-2020">
  <div class="sec-head"><span class="sec-num">真.3</span><h2>2020–2021 学年第 1 学期《宏观经济学》A 卷</h2></div>
  <p>${renderInline('**一、名词解释**：**自动稳定器**（原扫描件误印为“移动稳定器”）、潜在 GDP、边际消费倾向、菲利普斯曲线、通货膨胀。')}</p>
  <p>${renderInline('**二–四、客观与简答要点**：2009 年名义 14、实际 11 ⇒ GDP 平减指数 \\(14/11\\approx 1.27\\)（题干选项 1.30 约等于或扫描字迹误差，按公式掌握即可）；存货投资 = 741 − 524 − 222 = −5；等量增转移支付与税收时 GDP 增加；买卖股票和买二手房不计入当年 GDP，新房窗户属中间产品不重复计入，自行粉刷未发生市场交易不计入。')}</p>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 1</span><h3>两部门均衡、非意愿存货与乘数变动</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(C=100+0.9Y,\\; I=50\\)')}（10 亿美元）。</p>
    ${renderDisplayMath('(1)\\; Y^* = \\frac{100+50}{0.1} = 1500,\\quad C = 1450,\\quad S = 50')}
    ${renderDisplayMath('(2)\\; GDP=2000 \\implies AE = 100 + 0.9(2000) + 50 = 1950 \\implies IU = 2000 - 1950 = 50')}
    <div class="ans-block">${renderDisplayMath('(3)\\; I:50\\to 100 \\implies \\Delta Y = 50 \\times 10 = 500\\quad (4)\\; b:0.9\\to 0.6 \\implies k: 10 \\to 2.5')}</div>
  </article>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 2</span><h3>IS-LM-AS 联动求解</h3></div>
    <aside class="errata-note" data-label="扫描勘误">${renderInline('原件 \\(M=9D, D=2\\) 系印刷模糊，按原题 \\(M=90, P=2\\) 求解。')}</aside>
    <p class="ex-stem">已知 ${renderInline('\\(C=80+0.8Y_d,\\; I=20-5r,\\; G=20,\\; T=0.25Y,\\; Y_f=285,\\; L=0.4Y-10r,\\; M=90\\)')}。</p>
    ${renderDisplayMath('IS: 0.4Y + 5r = 120,\\qquad LM: 0.4Y - 10r = \\frac{90}{P} \\implies AD: 0.6Y = 120 + \\frac{45}{P} \\Rightarrow Y = 200 + \\frac{75}{P}')}
    ${renderDisplayMath('(1)\\; P = 2 \\implies Y = 237.5,\\quad r = 5\\%')}
    ${renderDisplayMath('(2)\\; AS: Y = 235 + 40P \\implies 40P^2 + 35P - 75 = 0 \\implies P = 1,\\quad Y = 275')}
    ${renderDisplayMath('(3)\\; Y_f = 285 \\implies P = \\frac{285-235}{40} = 1.25,\\quad 0.6(285) = 120 + \\Delta G + \\frac{45}{1.25} \\implies \\Delta G = 15')}
    <div class="ans-block">${renderDisplayMath('(4)\\; \\text{货币政策达 } Y_f=285\\text{：} 171 = 120 + \\frac{0.5M}{1.25} \\implies M = 127.5,\\quad \\Delta M = +37.5')}</div>
  </article>
</section>

<section class="chapter-sec paper-divider" id="paper-2025">
  <div class="sec-head"><span class="sec-num">真.4</span><h2>2025–2026 学年第 1 学期《宏观经济学》A 卷（部分还原版）</h2></div>
  <p>${renderInline('**一、名词解释**：消费者价格指数（CPI）、乘数效应、投机性货币需求、古典总供给曲线、充分就业预算盈余。')}</p>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 1</span><h3>比例税三部门均衡与储蓄恒等式校验</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(C=1000+0.75Y_d,\\; I=800,\\; G=750,\\; T=600+0.2Y\\)')}（原卷印作 ${renderInline('\\(0.2Q\\)')}）。</p>
    ${renderDisplayMath('Y = 1000 + 0.75(0.8Y - 600) + 800 + 750 = 2100 + 0.6Y \\implies Y^* = 5250')}
    ${renderDisplayMath('T = 1650,\\quad Y_d = 3600,\\quad k_I = \\frac{1}{1-0.75(0.8)} = 2.5,\\quad C = 3700')}
    <div class="ans-block">${renderDisplayMath('S_p = Y_d - C = -100,\\quad S_g = T - G = 900 \\implies S_p + S_g = 800 = I\\; (\\text{恒等闭合})')}</div>
  </article>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 2</span><h3>劳动市场均衡与凯恩斯粘性工资总供给方程</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(Y=100N-0.2N^2,\\; N_s=100+2.5(W/P),\\; N_d=250-2.5(W/P)\\)')}。</p>
    ${renderDisplayMath('(1)\\; 100 + 2.5\\frac{W}{P} = 250 - 2.5\\frac{W}{P} \\implies \\left(\\frac{W}{P}\\right)^* = 30,\\quad N^* = 175,\\quad Y^* = 100(175)-0.2(175)^2 = 11375')}
    <div class="ans-block">${renderDisplayMath('(2)\\; W=20\\text{ 且劳动供给完全弹性时，由 } N = N_d = 250 - \\frac{50}{P}\\text{ 得：} AS: Y = 12500 - \\frac{500}{P^2}')}</div>
  </article>
  <article class="example-item">
    <div class="ex-header"><span class="ex-badge">计算题 3</span><h3>IS-LM 均衡与总需求方程推导</h3></div>
    <p class="ex-stem">已知 ${renderInline('\\(C=400+0.75Y,\\; I=1200-50r,\\; G=400,\\; M=1000,\\; L=0.5Y-100r\\)')}。</p>
    ${renderDisplayMath('IS: Y = 8000 - 200r,\\qquad LM: \\frac{1000}{P} = 0.5Y - 100r \\Rightarrow Y - 200r = \\frac{2000}{P}')}
    <div class="ans-block">${renderDisplayMath('(1)\\; P = 1 \\implies 2Y = 10000 \\implies Y^* = 5000,\\quad r^* = 15\\%\\qquad (2)\\; AD: Y = 4000 + \\frac{1000}{P}')}</div>
  </article>
  <p>${renderInline('**三、简答题要点**：① 收入从富人转给穷人通常能提高国民收入（因低收入群体边际消费倾向更高，总消费支出上升）；② 均衡利率由货币供求（流动偏好理论）或储蓄-投资（可贷资金理论）决定；③ 减税短期使 AD 右移，产出、就业、物价、消费与利率上升，而投资受产出带动上升与利率挤出下降双重影响，净效应视相对强度而定。')}</p>
</section>`;
}

function buildSectionBody(meta: HandbookSectionMeta, resolveImg: ImgResolver): string {
  if (meta.id === 'intro') return buildIntroSection();
  if (meta.id === 'models') return buildModelsSection();
  if (meta.id === 'types') return buildTypesSection();
  if (meta.id === 'review-summary') return buildReviewSummarySection();
  if (meta.id === 'review-drills') return buildReviewDrillsSection();
  if (meta.id === 'past-papers') return buildPastPapersSection();

  // Chapters ch1..ch8 (Style 1: Part I exposition strictly separated from Part II worked examples & terms)
  const chNum = Number(meta.id.replace('ch', ''));
  const chMeta = chaptersMeta.find((c) => c.id === chNum)!;
  const chRecs = recitationQuestions.filter((q) => q.chapterId === chNum);
  const chHws = homeworkQuestions.filter((h) => h.chapterId === chNum);
  const chTerms = terminologyQuestions.filter((t) => t.chapterId === chNum);
  const chSourceNote = PPT_COVERAGE_NOTE[chNum] || '课堂课件与马工程《西方经济学（下册）第 2 版》。';
  const marxRef = CHAPTER_TO_MARX[chNum] || '';

  let diagramHtml = '';
  if (chNum === 1) {
    diagramHtml = renderDiagramFigure(
      'circular-flow.png',
      '图 1-1：宏观经济国民收入循环流量模型（来源：《超全整理》核验配图）',
      resolveImg
    );
  } else if (chNum === 3) {
    diagramHtml = renderDiagramFigure(
      'keynesian-cross.png',
      '图 3-1：凯恩斯交叉图与均衡国民收入决定（来源：《超全整理》核验配图）',
      resolveImg
    );
  } else if (chNum === 6) {
    diagramHtml =
      renderDiagramFigure(
        'fiscal-ad-shift.jpg',
        '图 6-1：扩张性财政政策下总需求曲线 AD 向右移动（来源：《超全整理》核验配图）',
        resolveImg
      ) +
      renderDiagramFigure(
        'lras-neutrality.jpg',
        '图 6-2：长期总供给曲线 LRAS 垂直与长期货币中性（来源：《超全整理》核验配图）',
        resolveImg
      );
  }

  const outlineLinks = chMeta.sections
    .map((sec, idx) => `<a href="#sec-${sec.id.replace('.', '-')}">§${chNum}.${idx + 1} ${escapeHtml(sec.title.replace(/^第[一二三四五六七八九十]+节\s*/, ''))}</a>`)
    .concat(chHws.length > 0 ? [`<a href="#ch${chNum}-examples">本章例题 (${chHws.length})</a>`] : [])
    .concat(chTerms.length > 0 ? [`<a href="#ch${chNum}-terms">名词解释 (${chTerms.length})</a>`] : [])
    .join('\n    ');

  const sectionBlocks = chMeta.sections
    .map((sec, secIdx) => {
      const secRecs = chRecs.filter((q) => q.sectionId === sec.id);
      if (secRecs.length === 0) return '';
      const cards = secRecs
        .map((q) => {
          const cleanTitle = q.title
            .replace(/\s*[（(][^()（）]*(?:p\d|马工程|蜂考|讲义|PDF)[^()（）]*[）)]\s*$/, '')
            .trim();
          const coreBadge = q.isCore ? '<span class="tag-core">核心必背</span>' : '';
          return `<div class="rec-topic" id="rec-${q.id}">
  <h4 class="rec-topic-title">${q.id}. ${escapeHtml(cleanTitle)}${coreBadge}</h4>
  ${renderMarkdownBlock(q.content, true)}
</div>`;
        })
        .join('\n');
      const numCode = `${String(chNum).padStart(2, '0')}.${secIdx + 1}`;
      return `<section class="chapter-sec" id="sec-${sec.id.replace('.', '-')}">
  <div class="sec-head"><span class="sec-num">${numCode}</span><h2>${escapeHtml(sec.title)}</h2></div>
  ${cards}
</section>`;
    })
    .join('\n');

  const hwItemsHtml =
    chHws.length > 0
      ? chHws
          .map(
            (h, idx) => `<article class="example-item">
          <div class="ex-header">
            <span class="ex-badge">例题 ${chNum}-${idx + 1} · ${h.points} 分</span>
            <h3>${escapeHtml(h.sourceLabel || `第 ${chNum} 章典型例题`)}</h3>
          </div>
          <p class="ex-stem">${renderInline(h.question)}</p>
          <div class="ex-solution">${renderMarkdownBlock(h.answer)}</div>
        </article>`
          )
          .join('\n')
      : '';

  const termsHtml =
    chTerms.length > 0
      ? `<div id="ch${chNum}-terms" style="margin-top:30px;">
          <h3 class="sec-inline-h" style="margin:0 0 10px;color:var(--hb-accent);">本章名词解释速览（${chTerms.length} 条）</h3>
          <div class="table-wrap">
            <table class="spec-table">
              <thead><tr><th style="width:28%">术语</th><th>精准定义</th></tr></thead>
              <tbody>
                ${chTerms
                  .map(
                    (t) =>
                      `<tr><td><strong>${renderInline(t.term, false)}</strong></td><td>${renderInline(t.definition)}</td></tr>`
                  )
                  .join('\n')}
              </tbody>
            </table>
          </div>
        </div>`
      : '';

  const part2Html =
    chHws.length > 0 || chTerms.length > 0
      ? `<section class="examples-section" id="ch${chNum}-examples">
          <div class="part-marker examples-marker"><span>第二部分 · 本章例题与术语精讲</span></div>
          ${hwItemsHtml}
          ${termsHtml}
        </section>`
      : '';

  const leadText =
    chHws.length > 0 || chTerms.length > 0
      ? '第一部分按课堂知识点顺序精讲概念、公式与机制；第二部分集中拆解本章典型计算推导例题与名词解释。'
      : '本章为导论章节，按课堂 PPT 顺序精讲宏观经济学的研究对象、分析方法与理论演进脉络。';

  return `
<header class="chapter-header" id="ch${chNum}">
  <div class="chapter-kicker">第 ${chNum} 章 · ${escapeHtml(marxRef || '核心章节')}</div>
  <h1 class="chapter-title">${escapeHtml(chMeta.title)}</h1>
  <p class="chapter-lead">${leadText}</p>
  <nav class="chapter-outline" aria-label="本章结构">
    ${outlineLinks}
  </nav>
</header>

${renderHlLegend()}

<div class="part-marker"><span>第一部分 · 正文精讲</span></div>
<aside class="intuition-note" data-label="资料范围">${escapeHtml(chSourceNote)}</aside>
${diagramHtml}
${sectionBlocks}
${part2Html}`;
}

function buildSyncAndStylusScript(sectionId: string): string {
  const secIdJson = JSON.stringify(sectionId);
  return `<script>
(function() {
  const SECTION_ID = ${secIdJson};
  const shell = document.getElementById('sec-shell') || document.getElementById('doc-shell');

  function applyTheme(data) {
    if (!data || typeof data !== 'object') return;
    const paper = data.paperTheme || data.paper;
    const font = data.fontTheme || data.font;
    if (paper) document.documentElement.setAttribute('data-paper', String(paper));
    if (font) document.documentElement.setAttribute('data-font', String(font));
    let darkVal = null;
    if (typeof data.isDark === 'boolean') darkVal = data.isDark;
    else if (typeof data.dark === 'boolean') darkVal = data.dark;
    else if (data.theme === 'dark' || data.theme === 'light') darkVal = data.theme === 'dark';
    if (darkVal !== null) {
      document.documentElement.setAttribute('data-dark', darkVal ? 'true' : 'false');
      document.documentElement.classList.toggle('dark', darkVal);
    }
    if (typeof data.fontSize === 'number' && data.fontSize >= 12 && data.fontSize <= 24 && shell) {
      shell.style.fontSize = Math.max(13, Math.min(20, data.fontSize - 1.5)) + 'px';
    }
  }

  function scrollToAnchor(rawId, behavior) {
    if (!rawId) return;
    const id = String(rawId).replace(/^#/, '').trim();
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: behavior || 'smooth', block: 'start' });
  }

  window.addEventListener('message', (e) => {
    const data = e && e.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'HANDBOOK_THEME_SYNC') applyTheme(data);
    else if (data.type === 'HANDBOOK_SCROLL_TO') scrollToAnchor(data.anchor || data.id || data.hash, 'smooth');
  });

  window.addEventListener('hashchange', () => {
    if (location.hash) scrollToAnchor(location.hash, 'smooth');
  });

  document.querySelectorAll('[data-nav-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-nav-section');
      if (!targetId) return;
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'HANDBOOK_NAV', sectionId: targetId }, '*');
      } else {
        location.href = './' + targetId + '.html';
      }
    });
  });

  window.addEventListener('DOMContentLoaded', () => {
    if (location.hash) setTimeout(() => scrollToAnchor(location.hash, 'auto'), 40);
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'HANDBOOK_SECTION_READY', sectionId: SECTION_ID }, '*');
      }
    } catch (_) {}
  });
})();
</script>
<script>
(function() {
  const TARGET_EL = document.getElementById('sec-shell') || document.getElementById('doc-shell');
  if (!TARGET_EL) return;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const STORAGE_KEY = 'macro_stylus_v1:handbook:' + ${secIdJson};
  const COLORS = ['#dc2626', '#2563eb', '#059669', '#d97706', '#1e293b'];
  const MAX_STROKES = 600;

  let strokes = [];
  let active = false;
  let tool = 'pen';
  let color = COLORS[0];
  let drawing = null;
  let activePathEl = null;
  let activePointerId = null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) strokes = parsed;
    }
  } catch (_) {}

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'hb-stylus-svg idle-empty');
  svg.setAttribute('viewBox', '0 0 1000 1000');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  TARGET_EL.appendChild(svg);

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'hb-stylus-fab';
  fab.textContent = '✎ 批注';
  fab.title = '开启/关闭手写批注（笔迹保存在本机浏览器）';
  document.body.appendChild(fab);

  const bar = document.createElement('div');
  bar.className = 'hb-stylus-bar';
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', '手写批注工具栏');
  bar.innerHTML = [
    '<button type="button" class="hb-st-btn active" data-st-tool="pen">细笔</button>',
    '<button type="button" class="hb-st-btn" data-st-tool="pen-med">中笔</button>',
    '<button type="button" class="hb-st-btn" data-st-tool="highlighter">荧光</button>',
    '<button type="button" class="hb-st-btn" data-st-tool="eraser">橡皮</button>',
    '<span class="hb-st-sep"></span>',
    COLORS.map((c, idx) => '<button type="button" class="hb-st-color' + (idx === 0 ? ' active' : '') + '" data-st-color="' + c + '" style="background:' + c + '" aria-label="画笔颜色 ' + c + '"></button>').join(''),
    '<span class="hb-st-sep"></span>',
    '<button type="button" class="hb-st-btn" data-st-act="undo">撤销</button>',
    '<button type="button" class="hb-st-btn" data-st-act="clear">清空</button>',
    '<button type="button" class="hb-st-btn done" data-st-act="done">完成</button>'
  ].join('');
  document.body.appendChild(bar);

  function pointsToPathD(pts) {
    if (!pts || !pts.length) return '';
    const p0 = pts[0];
    const x0 = (p0[0] * 1000).toFixed(2);
    const y0 = (p0[1] * 1000).toFixed(2);
    if (pts.length === 1) {
      return 'M ' + x0 + ' ' + y0 + ' L ' + (p0[0] * 1000 + 0.05).toFixed(2) + ' ' + (p0[1] * 1000 + 0.05).toFixed(2);
    }
    let d = 'M ' + x0 + ' ' + y0;
    for (let i = 1; i < pts.length; i++) {
      d += ' L ' + (pts[i][0] * 1000).toFixed(2) + ' ' + (pts[i][1] * 1000).toFixed(2);
    }
    return d;
  }

  function createStrokePath(s) {
    const el = document.createElementNS(SVG_NS, 'path');
    el.setAttribute('d', pointsToPathD(s.pts));
    el.setAttribute('stroke', s.color || (s.tool === 'highlighter' ? '#d97706' : '#dc2626'));
    el.setAttribute('stroke-width', String(s.width || (s.tool === 'highlighter' ? 16 : 2.2)));
    if (s.tool === 'highlighter') {
      el.setAttribute('stroke-opacity', '0.28');
      el.setAttribute('class', 'hb-hl');
    } else {
      el.setAttribute('stroke-opacity', '0.92');
    }
    return el;
  }

  function syncVisibility() {
    const hasInk = strokes.length > 0 || !!drawing;
    svg.classList.toggle('idle-empty', !active && !hasInk);
    svg.classList.toggle('active', active);
    svg.classList.toggle('eraser', active && tool === 'eraser');
    fab.classList.toggle('has-ink', strokes.length > 0);
  }

  function saveStrokes() {
    try {
      if (strokes.length === 0) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(strokes.slice(-MAX_STROKES)));
    } catch (_) {}
    syncVisibility();
  }

  function renderAll() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    for (let i = 0; i < strokes.length; i++) {
      const s = strokes[i];
      if (!s || !Array.isArray(s.pts) || s.pts.length === 0) continue;
      svg.appendChild(createStrokePath(s));
    }
    if (drawing && drawing.pts && drawing.pts.length > 0) {
      activePathEl = createStrokePath(drawing);
      svg.appendChild(activePathEl);
    } else {
      activePathEl = null;
    }
    syncVisibility();
  }

  function setStylusActive(next, notifyParent) {
    active = !!next;
    bar.classList.toggle('open', active);
    fab.style.display = active ? 'none' : 'inline-flex';
    syncVisibility();
    if (notifyParent && window.parent && window.parent !== window) {
      try { window.parent.postMessage({ type: 'HANDBOOK_STYLUS_STATE', active }, '*'); } catch (_) {}
    }
  }

  function eraseNear(rx, ry) {
    const rect = svg.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    const tolSq = 18 * 18;
    const before = strokes.length;
    strokes = strokes.filter((s) => {
      if (!s || !Array.isArray(s.pts)) return false;
      for (let i = 0; i < s.pts.length; i++) {
        const dx = (s.pts[i][0] - rx) * w;
        const dy = (s.pts[i][1] - ry) * h;
        if (dx * dx + dy * dy <= tolSq) return false;
      }
      return true;
    });
    if (strokes.length !== before) {
      saveStrokes();
      renderAll();
    }
  }

  function getRelPoint(e) {
    const rect = svg.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    return [
      Math.max(0, Math.min(1, Number(((e.clientX - rect.left) / w).toFixed(5)))),
      Math.max(0, Math.min(1, Number(((e.clientY - rect.top) / h).toFixed(5)))),
    ];
  }

  svg.addEventListener('pointerdown', (e) => {
    if (!active) return;
    e.preventDefault();
    try { svg.setPointerCapture(e.pointerId); } catch (_) {}
    activePointerId = e.pointerId;
    const pt = getRelPoint(e);
    if (tool === 'eraser') {
      eraseNear(pt[0], pt[1]);
      return;
    }
    const width = tool === 'highlighter' ? 16 : (tool === 'pen-med' ? 4.2 : 2.2);
    drawing = { tool: tool === 'highlighter' ? 'highlighter' : 'pen', color, width, pts: [pt] };
    activePathEl = createStrokePath(drawing);
    svg.appendChild(activePathEl);
    syncVisibility();
  });

  svg.addEventListener('pointermove', (e) => {
    if (!active || activePointerId !== e.pointerId) return;
    e.preventDefault();
    const pt = getRelPoint(e);
    if (tool === 'eraser') {
      eraseNear(pt[0], pt[1]);
      return;
    }
    if (!drawing || !activePathEl) return;
    drawing.pts.push(pt);
    activePathEl.setAttribute('d', pointsToPathD(drawing.pts));
  });

  function finishStroke(e) {
    if (activePointerId !== e.pointerId) return;
    activePointerId = null;
    try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
    if (drawing && drawing.pts.length > 0) {
      strokes.push(drawing);
      drawing = null;
      activePathEl = null;
      saveStrokes();
    }
  }
  svg.addEventListener('pointerup', finishStroke);
  svg.addEventListener('pointercancel', finishStroke);

  fab.addEventListener('click', () => setStylusActive(true, true));
  bar.querySelectorAll('[data-st-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      tool = btn.getAttribute('data-st-tool');
      bar.querySelectorAll('[data-st-tool]').forEach((b) => b.classList.toggle('active', b === btn));
      syncVisibility();
    });
  });
  bar.querySelectorAll('[data-st-color]').forEach((btn) => {
    btn.addEventListener('click', () => {
      color = btn.getAttribute('data-st-color');
      bar.querySelectorAll('[data-st-color]').forEach((b) => b.classList.toggle('active', b === btn));
      if (tool === 'eraser') {
        tool = 'pen';
        bar.querySelectorAll('[data-st-tool]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-st-tool') === 'pen'));
        syncVisibility();
      }
    });
  });
  bar.querySelector('[data-st-act="undo"]').addEventListener('click', () => {
    if (strokes.length > 0) {
      strokes.pop();
      saveStrokes();
      renderAll();
    }
  });
  bar.querySelector('[data-st-act="clear"]').addEventListener('click', () => {
    if (strokes.length > 0 && confirm('确定清空本页所有手写批注吗？')) {
      strokes = [];
      saveStrokes();
      renderAll();
    }
  });
  bar.querySelector('[data-st-act="done"]').addEventListener('click', () => setStylusActive(false, true));

  window.addEventListener('message', (e) => {
    const d = e && e.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === 'HANDBOOK_STYLUS_TOGGLE') {
      const next = typeof d.active === 'boolean' ? d.active : !active;
      setStylusActive(next, false);
    }
  });

  renderAll();
})();
</script>`;
}

function buildSectionHtml(meta: HandbookSectionMeta, idx: number, total: number): string {
  const prev = idx > 0 ? HANDBOOK_SECTIONS[idx - 1] : null;
  const next = idx < total - 1 ? HANDBOOK_SECTIONS[idx + 1] : null;
  const bodyHtml = buildSectionBody(meta, (fn) => `../img/${fn}`);

  const prevBtn = prev
    ? `<button type="button" class="sec-nav-btn prev" data-nav-section="${prev.id}"><span class="sec-nav-label">← 上一节</span><span class="sec-nav-title">${escapeHtml(prev.label)}</span></button>`
    : '<div style="flex:0 1 48%;"></div>';
  const nextBtn = next
    ? `<button type="button" class="sec-nav-btn next" data-nav-section="${next.id}"><span class="sec-nav-label">下一节 →</span><span class="sec-nav-title">${escapeHtml(next.label)}</span></button>`
    : '<div style="flex:0 1 48%;"></div>';

  return `<!DOCTYPE html>
<html lang="zh-CN" data-paper="default" data-font="system" data-dark="false" data-hb-theme="hobonichi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(meta.label)} · 宏观经济学讲义</title>
<link rel="stylesheet" href="../handbook-section.css" />
<link rel="stylesheet" href="../handbook-themes.css" />
<link rel="stylesheet" href="../handbook-annotations.css" />
</head>
<body>
  <div class="sec-wrap">
    <article class="sec-shell" id="sec-shell">
      <div class="sec-eyebrow">
        <span class="sec-eyebrow-group">${escapeHtml(meta.group)}</span>
        <span class="sec-eyebrow-idx">${idx + 1} / ${total}</span>
      </div>
      <div class="sec-body">
${bodyHtml}
      </div>
      <nav class="sec-nav" aria-label="章节翻页">
        ${prevBtn}
        ${nextBtn}
      </nav>
    </article>
  </div>
${buildSyncAndStylusScript(meta.id)}
<script src="../handbook-themes.js"></script>
<script src="../handbook-annotations.js"></script>
</body>
</html>
`;
}

function buildFullBookHtml(resolveImg: ImgResolver, inlineCss?: string, inlineThemeJs?: string): string {
  const tocLinks = HANDBOOK_SECTIONS.map(
    (s, idx) =>
      `<li><a href="#${s.id}"><strong>${idx + 1}.</strong> ${escapeHtml(s.label)}</a></li>`
  ).join('\n');

  const allBodies = HANDBOOK_SECTIONS.map((s) => {
    const raw = buildSectionBody(s, resolveImg);
    const local = raw
      .replace(/href="\.\/[a-z0-9-]+\.html(#[^"]+)"/g, 'href="$1"')
      .replace(/<h1 class="chapter-title">([\s\S]*?)<\/h1>/g, '<h2 class="chapter-title">$1</h2>');
    return `<div class="hb-full-section">${local}</div>`;
  }).join('\n<hr class="full-book-divider" />\n');

  const styleTag = inlineCss
    ? `<style>\n${inlineCss}\n</style>`
    : `<link rel="stylesheet" href="./handbook-section.css" />\n<link rel="stylesheet" href="./handbook-themes.css" />\n<link rel="stylesheet" href="./handbook-annotations.css" />`;
  const themeJsTag = inlineThemeJs
    ? `<script>\n${inlineThemeJs}\n</script>`
    : `<script src="./handbook-themes.js"></script>\n<script src="./handbook-annotations.js"></script>`;

  return `<!DOCTYPE html>
<html lang="zh-CN" data-paper="default" data-font="system" data-dark="false" data-hb-theme="hobonichi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>《宏观经济学》全本复习总结与精编讲义</title>
${styleTag}
</head>
<body>
  <div class="sec-wrap">
    <article class="doc-shell sec-shell" id="doc-shell">
      <div class="sec-eyebrow">
        <span class="sec-eyebrow-group">全本合集 · Style 1 舒展纸感版</span>
        <span class="sec-eyebrow-idx">共 ${HANDBOOK_SECTIONS.length} 节</span>
      </div>
      <div class="sec-body">
        <header class="chapter-header">
          <div class="chapter-kicker">Full Handbook · 合订本</div>
          <h1 class="chapter-title">《宏观经济学》复习总结与精编讲义</h1>
          <p class="chapter-lead">课堂 540 页去重课件（第 1–6 章） + 马工程《西方经济学（下册）第 2 版》 + 《蜂考突击课》 + 《重点知识点超全整理》 + 81 页《第一部分 复习总结》（含模拟卷一/二与 4 套西农本科真题）</p>
        </header>
        <div class="cover-toc-card">
          <div class="cover-toc-title">全书三卷目录</div>
          <ol class="full-toc-list">${tocLinks}</ol>
        </div>
        ${allBodies}
      </div>
    </article>
  </div>
${buildSyncAndStylusScript('full-book')}
${themeJsTag}
</body>
</html>
`;
}

function buildInlinedCssWithFonts(): string {
  let css = fs.readFileSync(path.join(OUT_DIR, 'handbook-section.css'), 'utf-8');
  const themesCssPath = path.join(OUT_DIR, 'handbook-themes.css');
  if (fs.existsSync(themesCssPath)) {
    css += '\n' + fs.readFileSync(themesCssPath, 'utf-8');
  }
  css = css.replace(/url\("\.\/fonts\/([^"]+\.woff2)"\)/g, (_m, fontName: string) => {
    const fp = path.join(FONTS_DIR, fontName);
    const b64 = fs.readFileSync(fp).toString('base64');
    return `url("data:font/woff2;base64,${b64}")`;
  });
  return css;
}

function auditHtml(filePath: string, html: string) {
  const issues: string[] = [];
  const noStyleScript = html
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '');
  if (/(?:src|href)=["']https?:\/\//i.test(noStyleScript)) issues.push('external http(s) resource');
  if (noStyleScript.includes('katex-error')) issues.push('katex-error');
  if (/<canvas|createElement\(['"]canvas['"]\)/i.test(html)) issues.push('legacy canvas');
  if (/&amp;amp;/.test(noStyleScript)) issues.push('double-escaped &amp;amp;');
  for (const ad of ['诚邀学', '扫码看答案', 'QQ3201177180', '稀缺资源']) {
    if (noStyleScript.includes(ad)) issues.push(`ad/watermark leak: ${ad}`);
  }
  if (/\\\(|\\\[|\$\$/.test(noStyleScript)) {
    issues.push('unrendered math delimiter');
  }
  for (const legacy of ['story-box', 'example-box', 'pitfall-box', 'proof-box', 'math-box', 'volume-banner', 'pill-pitfall', 'formula-card']) {
    if (new RegExp(`class="[^"]*\\b${legacy}\\b`).test(noStyleScript)) {
      issues.push(`legacy class present: ${legacy}`);
    }
  }
  if (!noStyleScript.includes('class="chapter-header"')) issues.push('missing chapter-header');
  if (!noStyleScript.includes('class="hl-legend"')) issues.push('missing hl-legend');
  const hlHits = new Set<string>();
  for (const m of noStyleScript.matchAll(/\bhl-(?:bg|fg)-[a-z]+\b/g)) {
    hlHits.add(m[0]);
  }
  if (hlHits.size < 5) issues.push(`insufficient semantic highlight variety (${hlHits.size})`);
  const ids = new Map<string, number>();
  for (const m of noStyleScript.matchAll(/\bid="([^"]+)"/g)) {
    ids.set(m[1], (ids.get(m[1]) || 0) + 1);
  }
  for (const [id, cnt] of ids.entries()) {
    if (cnt > 1) issues.push(`duplicate id="${id}" (${cnt})`);
  }
  if (issues.length > 0) {
    throw new Error(`[HANDBOOK AUDIT FAIL] ${path.basename(filePath)}: ${issues.join(', ')}`);
  }
}

function main() {
  fs.mkdirSync(SECTIONS_DIR, { recursive: true });
  const total = HANDBOOK_SECTIONS.length;

  // Verify all 4 diagrams exist
  for (const fn of Object.keys(DIAGRAM_FILES)) {
    const fp = path.join(IMG_DIR, fn);
    if (!fs.existsSync(fp)) {
      throw new Error(`[HANDBOOK ERROR] Missing diagram: ${fp}`);
    }
  }

  // Clean obsolete sections if any
  const keep = new Set(HANDBOOK_SECTIONS.map((s) => `${s.id}.html`));
  for (const f of fs.readdirSync(SECTIONS_DIR)) {
    if (f.endsWith('.html') && !keep.has(f)) {
      fs.rmSync(path.join(SECTIONS_DIR, f));
    }
  }

  for (let i = 0; i < total; i++) {
    const meta = HANDBOOK_SECTIONS[i];
    const html = buildSectionHtml(meta, i, total);
    const outPath = path.join(SECTIONS_DIR, `${meta.id}.html`);
    auditHtml(outPath, html);
    fs.writeFileSync(outPath, html, 'utf-8');
    console.log(`[OK] sections/${meta.id}.html (${i + 1}/${total}, ${Buffer.byteLength(html, 'utf-8')} bytes)`);
  }

  const fullHtml = buildFullBookHtml((fn) => `./img/${fn}`);
  const fullPath = path.join(OUT_DIR, 'index.html');
  auditHtml(fullPath, fullHtml);
  fs.writeFileSync(fullPath, fullHtml, 'utf-8');
  console.log(`[OK] index.html (${Buffer.byteLength(fullHtml, 'utf-8')} bytes)`);

  // Write self-contained standalone offline HTML copy if Downloads dir exists
  if (fs.existsSync(STANDALONE_DIR)) {
    const inlinedCss = buildInlinedCssWithFonts();
    const themeJsPath = path.join(OUT_DIR, 'handbook-themes.js');
    const inlinedThemeJs = fs.existsSync(themeJsPath) ? fs.readFileSync(themeJsPath, 'utf-8') : '';
    const standaloneHtml = buildFullBookHtml((fn) => {
      const mime = DIAGRAM_FILES[fn] || 'image/png';
      const b64 = fs.readFileSync(path.join(IMG_DIR, fn)).toString('base64');
      return `data:${mime};base64,${b64}`;
    }, inlinedCss, inlinedThemeJs);
    auditHtml(STANDALONE_FILE, standaloneHtml);
    fs.writeFileSync(STANDALONE_FILE, standaloneHtml, 'utf-8');
    console.log(
      `[OK] standalone offline copy: ${STANDALONE_FILE} (${Buffer.byteLength(standaloneHtml, 'utf-8')} bytes)`
    );
  }

  console.log(`[HANDBOOK PASS] Built ${total} sections + full-book index.html with 0 audit issues.`);
}

main();
