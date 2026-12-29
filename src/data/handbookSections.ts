export interface HandbookSectionMeta {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  group: '导读' | '第一卷 零基础8章' | '第二卷 核心模型与题型专题' | '第三卷 复习总结与西农真题';
}

export const HANDBOOK_GROUPS: HandbookSectionMeta['group'][] = [
  '导读',
  '第一卷 零基础8章',
  '第二卷 核心模型与题型专题',
  '第三卷 复习总结与西农真题',
];

export const HANDBOOK_SECTIONS: HandbookSectionMeta[] = [
  { id: 'intro', label: '讲义导读、章号对照与五源融合地图', shortLabel: '导读', badge: '序', group: '导读' },
  { id: 'ch1', label: '第一章 宏观经济学导论', shortLabel: '导论', badge: '01', group: '第一卷 零基础8章' },
  { id: 'ch2', label: '第二章 宏观经济总量及其衡量（马工程第9章）', shortLabel: '总量衡量', badge: '02', group: '第一卷 零基础8章' },
  { id: 'ch3', label: '第三章 简单国民收入决定理论（马工程第10章）', shortLabel: '收入决定', badge: '03', group: '第一卷 零基础8章' },
  { id: 'ch4', label: '第四章 IS-LM模型（马工程第11章）', shortLabel: 'IS-LM模型', badge: '04', group: '第一卷 零基础8章' },
  { id: 'ch5', label: '第五章 宏观经济政策分析（马工程第16章）', shortLabel: '宏观政策', badge: '05', group: '第一卷 零基础8章' },
  { id: 'ch6', label: '第六章 AD-AS模型（马工程第12章）', shortLabel: 'AD-AS模型', badge: '06', group: '第一卷 零基础8章' },
  { id: 'ch7', label: '第七章 失业、通货膨胀与经济周期（马工程第13章）', shortLabel: '失业通胀', badge: '07', group: '第一卷 零基础8章' },
  { id: 'ch8', label: '第八章 经济增长与开放宏观经济（马工程第14–15章）', shortLabel: '增长与开放', badge: '08', group: '第一卷 零基础8章' },
  { id: 'models', label: '专题 A：核心公式、传导链与对比三线表速查', shortLabel: '公式模型表', badge: 'A', group: '第二卷 核心模型与题型专题' },
  { id: 'types', label: '专题 B：6 大题型保姆级解题模板与避坑指南', shortLabel: '6大题型', badge: 'B', group: '第二卷 核心模型与题型专题' },
  { id: 'review-summary', label: '第一部分：复习总结（历年原题名词解释与核心问答）', shortLabel: '复习总结', badge: '总', group: '第三卷 复习总结与西农真题' },
  { id: 'review-drills', label: '第二部分：分章高频单选、判断、简答与计算精练', shortLabel: '高频精练', badge: '练', group: '第三卷 复习总结与西农真题' },
  { id: 'past-papers', label: '第三部分：期末模拟卷一/二与西农本科真题卷', shortLabel: '模拟与真题', badge: '真', group: '第三卷 复习总结与西农真题' },
];

const SECTION_ID_SET = new Set(HANDBOOK_SECTIONS.map((s) => s.id));

/**
 * 将任意讲义锚点（如 ch4#rec-18 / models#tbl-lm / review-summary / past-papers#paper-2016）解析为独立章节文件 ID 与内部 hash。
 */
export function resolveHandbookTarget(anchor?: string): { sectionId: string; hash: string } {
  const raw = (anchor || '').trim();
  if (!raw) return { sectionId: 'ch1', hash: '' };

  if (raw.includes('#')) {
    const [secPart, hashPart] = raw.split('#');
    const cleanSec = secPart.trim();
    const cleanHash = (hashPart || '').trim();
    if (SECTION_ID_SET.has(cleanSec)) {
      return { sectionId: cleanSec, hash: cleanHash };
    }
    return resolveHandbookTarget(cleanHash || cleanSec);
  }

  const clean = raw.replace(/^#/, '');
  if (SECTION_ID_SET.has(clean)) return { sectionId: clean, hash: '' };

  const chMatch = clean.match(/^ch([1-8])(?:[-_].*)?$/i);
  if (chMatch) return { sectionId: `ch${chMatch[1]}`, hash: clean === `ch${chMatch[1]}` ? '' : clean };

  if (/^sec([1-8])[-_]/.test(clean)) {
    const m = clean.match(/^sec([1-8])[-_]/);
    if (m) return { sectionId: `ch${m[1]}`, hash: clean };
  }

  if (clean.startsWith('tbl-') || clean.startsWith('model-')) return { sectionId: 'models', hash: clean };
  if (clean.startsWith('type-')) return { sectionId: 'types', hash: clean };
  if (clean.startsWith('rs-') || clean === 'bank') return { sectionId: 'review-summary', hash: clean === 'bank' ? '' : clean };
  if (clean.startsWith('drill-')) return { sectionId: 'review-drills', hash: clean };
  if (clean.startsWith('paper-') || clean === 'finals') return { sectionId: 'past-papers', hash: clean === 'finals' ? '' : clean };

  return { sectionId: 'ch1', hash: '' };
}
