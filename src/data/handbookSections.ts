export interface HandbookSectionMeta {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  group: '导读' | '第一卷 马工程·宏观经济学（第9–16章）' | '第二卷 核心模型与题型专题' | '第三卷 复习总结与西农真题';
}

export const HANDBOOK_GROUPS: HandbookSectionMeta['group'][] = [
  '导读',
  '第一卷 马工程·宏观经济学（第9–16章）',
  '第二卷 核心模型与题型专题',
  '第三卷 复习总结与西农真题',
];

export const HANDBOOK_SECTIONS: HandbookSectionMeta[] = [
  { id: 'intro', label: '讲义导读、资料来源与复习路径', shortLabel: '导读', badge: '序', group: '导读' },
  { id: 'ch9', label: '第九章 宏观经济的基本指标及其衡量', shortLabel: '基本指标', badge: '09', group: '第一卷 马工程·宏观经济学（第9–16章）' },
  { id: 'ch10', label: '第十章 短期经济波动模型：产品市场的均衡', shortLabel: '产品市场', badge: '10', group: '第一卷 马工程·宏观经济学（第9–16章）' },
  { id: 'ch11', label: '第十一章 短期经济波动模型：产品市场和货币市场的共同均衡', shortLabel: 'IS-LM模型', badge: '11', group: '第一卷 马工程·宏观经济学（第9–16章）' },
  { id: 'ch12', label: '第十二章 短期经济波动模型：总需求-总供给分析', shortLabel: 'AD-AS分析', badge: '12', group: '第一卷 马工程·宏观经济学（第9–16章）' },
  { id: 'ch13', label: '第十三章 失业、通货膨胀和经济周期', shortLabel: '失业与周期', badge: '13', group: '第一卷 马工程·宏观经济学（第9–16章）' },
  { id: 'ch14', label: '第十四章 经济增长和经济发展', shortLabel: '经济增长', badge: '14', group: '第一卷 马工程·宏观经济学（第9–16章）' },
  { id: 'ch15', label: '第十五章 开放经济的宏观经济学', shortLabel: '开放宏观', badge: '15', group: '第一卷 马工程·宏观经济学（第9–16章）' },
  { id: 'ch16', label: '第十六章 宏观经济政策', shortLabel: '宏观政策', badge: '16', group: '第一卷 马工程·宏观经济学（第9–16章）' },
  { id: 'models', label: '专题 A：核心公式、传导链与对比三线表速查', shortLabel: '公式模型表', badge: 'A', group: '第二卷 核心模型与题型专题' },
  { id: 'types', label: '专题 B：6 大题型解题模板与避坑指南', shortLabel: '6大题型', badge: 'B', group: '第二卷 核心模型与题型专题' },
  { id: 'review-summary', label: '第一部分：复习总结（名词解释与核心问答）', shortLabel: '复习总结', badge: '总', group: '第三卷 复习总结与西农真题' },
  { id: 'review-drills', label: '第二部分：分章高频单选、填空、简答与计算精练', shortLabel: '高频精练', badge: '练', group: '第三卷 复习总结与西农真题' },
  { id: 'past-papers', label: '第三部分：期末模拟卷一/二与西农本科真题全解', shortLabel: '模拟与真题', badge: '真', group: '第三卷 复习总结与西农真题' },
];

const SECTION_ID_SET = new Set(HANDBOOK_SECTIONS.map((s) => s.id));

const LEGACY_CH_MAP: Record<string, string> = {
  '1': 'ch9',
  '2': 'ch9',
  '3': 'ch10',
  '4': 'ch11',
  '5': 'ch16',
  '6': 'ch12',
  '7': 'ch13',
  '8': 'ch14',
};

/**
 * 将任意讲义锚点（如 ch11#rec-18 / models#tbl-lm / review-summary / past-papers#paper-2016）解析为独立章节文件 ID 与内部 hash。
 * 兼容旧版 ch1..ch8 锚点自动映射到马工程第 9–16 章。
 */
export function resolveHandbookTarget(anchor?: string): { sectionId: string; hash: string } {
  const raw = (anchor || '').trim();
  if (!raw) return { sectionId: 'ch9', hash: '' };

  if (raw.includes('#')) {
    const [secPart, hashPart] = raw.split('#');
    const cleanSec = secPart.trim();
    const cleanHash = (hashPart || '').trim();
    if (SECTION_ID_SET.has(cleanSec)) {
      return { sectionId: cleanSec, hash: cleanHash };
    }
    const legacy = cleanSec.match(/^ch([1-8])$/i);
    if (legacy) {
      return { sectionId: LEGACY_CH_MAP[legacy[1]] || 'ch9', hash: cleanHash };
    }
    return resolveHandbookTarget(cleanHash || cleanSec);
  }

  const clean = raw.replace(/^#/, '');
  if (SECTION_ID_SET.has(clean)) return { sectionId: clean, hash: '' };

  const marxMatch = clean.match(/^ch(9|1[0-6])(?:[-_].*)?$/i);
  if (marxMatch) {
    const sec = `ch${marxMatch[1]}`;
    return { sectionId: sec, hash: clean === sec ? '' : clean };
  }

  const legacyMatch = clean.match(/^ch([1-8])(?:[-_].*)?$/i);
  if (legacyMatch) {
    return { sectionId: LEGACY_CH_MAP[legacyMatch[1]] || 'ch9', hash: '' };
  }

  if (/^sec(9|1[0-6])[-_]/.test(clean)) {
    const m = clean.match(/^sec(9|1[0-6])[-_]/);
    if (m) return { sectionId: `ch${m[1]}`, hash: clean };
  }

  if (clean.startsWith('tbl-') || clean.startsWith('model-')) return { sectionId: 'models', hash: clean };
  if (clean.startsWith('type-')) return { sectionId: 'types', hash: clean };
  if (clean.startsWith('rs-') || clean === 'bank') return { sectionId: 'review-summary', hash: clean === 'bank' ? '' : clean };
  if (clean.startsWith('drill-')) return { sectionId: 'review-drills', hash: clean };
  if (clean.startsWith('paper-') || clean === 'finals') return { sectionId: 'past-papers', hash: clean === 'finals' ? '' : clean };

  return { sectionId: 'ch9', hash: '' };
}
