export interface HandbookSectionMeta {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  group: '导读' | '第一卷 课堂PPT主线与考纲补齐（第1–8章）' | '第二卷 核心模型与题型专题' | '第三卷 复习总结与西农真题';
}

export const HANDBOOK_GROUPS: HandbookSectionMeta['group'][] = [
  '导读',
  '第一卷 课堂PPT主线与考纲补齐（第1–8章）',
  '第二卷 核心模型与题型专题',
  '第三卷 复习总结与西农真题',
];

export const HANDBOOK_SECTIONS: HandbookSectionMeta[] = [
  { id: 'intro', label: '讲义导读、资料来源与复习路径', shortLabel: '导读', badge: '序', group: '导读' },
  { id: 'ch1', label: '第一章 宏观经济学导论', shortLabel: '导论', badge: '01', group: '第一卷 课堂PPT主线与考纲补齐（第1–8章）' },
  { id: 'ch2', label: '第二章 宏观经济总量及其衡量', shortLabel: '总量衡量', badge: '02', group: '第一卷 课堂PPT主线与考纲补齐（第1–8章）' },
  { id: 'ch3', label: '第三章 简单国民收入决定理论', shortLabel: '收入决定', badge: '03', group: '第一卷 课堂PPT主线与考纲补齐（第1–8章）' },
  { id: 'ch4', label: '第四章 IS-LM 模型', shortLabel: 'IS-LM模型', badge: '04', group: '第一卷 课堂PPT主线与考纲补齐（第1–8章）' },
  { id: 'ch5', label: '第五章 宏观经济政策分析', shortLabel: '宏观政策', badge: '05', group: '第一卷 课堂PPT主线与考纲补齐（第1–8章）' },
  { id: 'ch6', label: '第六章 AD-AS 模型', shortLabel: 'AD-AS模型', badge: '06', group: '第一卷 课堂PPT主线与考纲补齐（第1–8章）' },
  { id: 'ch7', label: '第七章 失业、通货膨胀与经济周期（补齐）', shortLabel: '失业与周期', badge: '07', group: '第一卷 课堂PPT主线与考纲补齐（第1–8章）' },
  { id: 'ch8', label: '第八章 经济增长与开放宏观经济（补齐）', shortLabel: '增长与开放', badge: '08', group: '第一卷 课堂PPT主线与考纲补齐（第1–8章）' },
  { id: 'models', label: '专题 A：核心公式、传导链与对比三线表速查', shortLabel: '公式模型表', badge: 'A', group: '第二卷 核心模型与题型专题' },
  { id: 'types', label: '专题 B：6 大题型解题模板与避坑指南', shortLabel: '6大题型', badge: 'B', group: '第二卷 核心模型与题型专题' },
  { id: 'review-summary', label: '第一部分：复习总结（名词解释与核心问答）', shortLabel: '复习总结', badge: '总', group: '第三卷 复习总结与西农真题' },
  { id: 'review-drills', label: '第二部分：分章高频单选、填空、简答与计算精练', shortLabel: '高频精练', badge: '练', group: '第三卷 复习总结与西农真题' },
  { id: 'past-papers', label: '第三部分：期末模拟卷一/二与西农本科真题全解', shortLabel: '模拟与真题', badge: '真', group: '第三卷 复习总结与西农真题' },
];

const SECTION_ID_SET = new Set(HANDBOOK_SECTIONS.map((s) => s.id));

const MARX_TO_PPT_CH_MAP: Record<string, string> = {
  '9': 'ch2',
  '10': 'ch3',
  '11': 'ch4',
  '12': 'ch6',
  '13': 'ch7',
  '14': 'ch8',
  '15': 'ch8',
  '16': 'ch5',
};

/**
 * 将任意讲义锚点（如 ch4#rec-18 / models#tbl-lm / review-summary / past-papers#paper-2016）解析为独立章节文件 ID 与内部 hash。
 * 兼容马工程章号 ch9..ch16 锚点自动映射回课堂 PPT 序 ch1..ch8。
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
    const marx = cleanSec.match(/^ch(9|1[0-6])$/i);
    if (marx) {
      return { sectionId: MARX_TO_PPT_CH_MAP[marx[1]] || 'ch1', hash: cleanHash };
    }
    return resolveHandbookTarget(cleanHash || cleanSec);
  }

  const clean = raw.replace(/^#/, '');
  if (SECTION_ID_SET.has(clean)) return { sectionId: clean, hash: '' };

  const pptMatch = clean.match(/^ch([1-8])(?:[-_].*)?$/i);
  if (pptMatch) {
    const sec = `ch${pptMatch[1]}`;
    return { sectionId: sec, hash: clean === sec ? '' : clean };
  }

  const marxMatch = clean.match(/^ch(9|1[0-6])(?:[-_].*)?$/i);
  if (marxMatch) {
    return { sectionId: MARX_TO_PPT_CH_MAP[marxMatch[1]] || 'ch1', hash: '' };
  }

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
