// 题库页码与出处映射（用于离线 Markdown 导出与页面参考标注）

export function stripTrailingPptTag(title: string): string {
  return title.replace(/\s*[（(][^()（）]*(?:讲义|课件|p|P|马工程|蜂考)[^()（）]*[）)]\s*$/, '').trim();
}

export const RECITATION_PPT_REFS: Record<number, string> = {
  1: '课件 p1_38-45',
  2: '课件 p1_10-35',
  3: '课件 p1_40-44',
  4: '课件 p2_1-18',
  5: '课件 p2_38-58',
  6: '课件 p2_20-37',
  7: '课件 p2_59-72',
  8: '课件 p2_73-82',
  9: '课件 p2_83-95',
  10: '马工程第9章',
  11: '课件 p3_15-38',
  12: '课件 p3_30-37',
  13: '课件 p3_39-48',
  14: '课件 p3_49-64',
  15: '课件 p3_65-83',
  16: '马工程第10章',
  17: '课件 p4_1-35',
  18: '课件 p4_36-62',
  19: '课件 p4_63-80',
  20: '课件 p4_81-98',
  21: '课件 p4_99-118',
  22: '课件 p4_105-115',
  23: '课件 p4_119-131',
  24: '课件 p5_1-22',
  25: '课件 p5_45-68',
  26: '马工程第16章',
  27: '课件 p5_23-38',
  28: '课件 p5_69-94',
  29: '课件 p5_95-109',
  30: '课件 p6_1-36',
  31: '课件 p6_37-62',
  32: '课件 p6_55-62',
  33: '课件 p6_63-74',
  34: '马工程第12章/蜂考',
  35: '马工程第13章/蜂考',
  36: '马工程第13章/蜂考',
  37: '马工程第13章/蜂考',
  38: '马工程第14章/蜂考',
  39: '马工程第14章/蜂考',
  40: '马工程第15章',
};

export const HOMEWORK_PPT_REFS: Record<number, string> = {
  1: '蜂考课时一 / 课件第2章',
  2: '课件 p2_20-58',
  3: '课件 p2_59-72',
  4: '课件 p3_49-83',
  5: '课件 p3_55-75',
  6: '课件 p4_36-131',
  7: '课件 p5_45-68',
  8: '课件 p5_23-38',
  9: '课件 p6_1-36',
  10: '马工程第13章/蜂考',
  11: '马工程第13章/蜂考',
  12: '马工程第14章/蜂考',
};

export const TERM_PPT_REFS: Record<number, string> = {};
export const FILL_PPT_REFS: Record<number, string> = {};
export const CHOICE_PPT_REFS: Record<number, string> = {};
export const CALC_PPT_REFS: Record<number, string> = {};
export const SHORT_PPT_REFS: Record<number, string> = {};
export const ESSAY_PPT_REFS: Record<number, string> = {};
