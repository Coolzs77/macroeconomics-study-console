// 《宏观经济学》六大题型专项题库与 100 分期末模考组卷引擎
import {
  SingleChoiceQuestion,
  CalculationQuestion,
  FillInQuestion,
  ShortAnswerQuestion,
  EssayQuestion,
  ExamPaper,
  TrueFalseQuestion,
} from './types';
import { terminologyQuestions } from './terminology';

export { terminologyQuestions };
export const trueFalseQuestions: TrueFalseQuestion[] = [];

// ==================== 1. 单项选择题（36题，1分/题） ====================
export const singleChoiceQuestions: SingleChoiceQuestion[] = [
  {
    id: 1,
    stem: '宏观经济学的中心理论是（ ）。',
    options: { A: '价格决定理论', B: '工资决定理论', C: '国民收入决定理论', D: '汇率决定理论' },
    correctKey: 'C',
    rationale: '微观经济学以价格理论为中心，宏观经济学以国民收入决定理论为中心（课件 p1_38-45）。',
    points: 1,
    chapterId: 1,
    recitationQuestionId: 1,
  },
  {
    id: 37,
    stem: '微观经济学与宏观经济学解决的核心问题分别是（ ）。',
    options: { A: '资源利用与资源配置', B: '资源配置与资源利用', C: '价格稳定与经济增长', D: '个量分析与总量分析' },
    correctKey: 'B',
    rationale: '微观经济学研究资源配置，宏观经济学研究资源利用（课件 p1_38-45）。',
    points: 1,
    chapterId: 1,
    recitationQuestionId: 1,
  },
  {
    id: 38,
    stem: '比较外生参数变化前后两个不同均衡状态的差异，而不考察中间过渡路径的分析方法是（ ）。',
    options: { A: '静态分析', B: '比较静态分析', C: '动态分析', D: '规范分析' },
    correctKey: 'B',
    rationale: '比较静态分析对比外生变量变化前后的均衡点差异，如 IS-LM 曲线移动前后的均衡对比（课件 p1_40-44）。',
    points: 1,
    chapterId: 1,
    recitationQuestionId: 3,
  },
  {
    id: 2,
    stem: '国内生产总值（GDP）表示一定时期内某一国家或地区领土范围内（ ）的市场价值总和。',
    options: {
      A: '所有经济交易',
      B: '所有市场交换的最终商品和劳务',
      C: '所有商品与劳务',
      D: '生产的所有最终商品和劳务',
    },
    correctKey: 'D',
    rationale: 'GDP 衡量的是当期生产的全部最终产品与劳务的市场价值，遵循国土原则（课件 p2_1-18 / 蜂考课时一）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 4,
  },
  {
    id: 3,
    stem: '如果钢铁、油漆、绝缘材料以及所有用来制造电烤炉的原料价值在计算 GDP 时都包括进去了，那么这种衡量方法（ ）。',
    options: {
      A: '因各种原材料都进入市场交易，所以衡量是正确的',
      B: '因重复记账导致过高衡量',
      C: '由于重复记账导致过低衡量',
      D: '没有影响',
    },
    correctKey: 'B',
    rationale: '原材料属于中间产品，计入 GDP 会造成重复计算，高估总产出（课件 p2_5-12 / 蜂考课时一）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 4,
  },
  {
    id: 4,
    stem: '下列各项中，应计入当年中国 GDP 的是（ ）。',
    options: {
      A: '居民购买的一套二手商品房的房价',
      B: '某企业在股市购买的 100 万元股票',
      C: '外资企业在中国境内工厂当年生产的汽车',
      D: '政府向低保户发放的救济金',
    },
    correctKey: 'C',
    rationale: 'GDP 遵循国土原则，外企在境内当期生产的最终产品计入中国 GDP；二手房、股票交易、政府转移支付均不计入（课件 p2_1-18）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 4,
  },
  {
    id: 5,
    stem: '用支出法核算 GDP 时，居民购买新建住房的支出应计入（ ）。',
    options: { A: '消费支出 C', B: '投资支出 I', C: '政府购买 G', D: '净出口 NX' },
    correctKey: 'B',
    rationale: '支出法中居民购买新建住房计入固定资产投资 I，不计入消费 C（课件 p2_38-50）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 5,
  },
  {
    id: 6,
    stem: '下列哪一项不属于支出法 GDP 中的政府购买（G）？（ ）',
    options: {
      A: '政府修建高速公路的支出',
      B: '政府向公务员支付的薪金',
      C: '政府向退伍军人发放的抚恤金',
      D: '政府采购办公电脑的支出',
    },
    correctKey: 'C',
    rationale: '抚恤金、养老金、失业救济金等属于政府转移支付，无对应当期产品生产，不计入 G（课件 p2_46-52）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 5,
  },
  {
    id: 7,
    stem: '从国内生产总值（GDP）中扣除折旧后得到的是（ ）。',
    options: { A: '国民生产总值 GNP', B: '国内生产净值 NDP', C: '国民收入 NI', D: '个人可支配收入 DPI' },
    correctKey: 'B',
    rationale: 'NDP = GDP - 折旧（课件 p2_20-35）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 6,
  },
  {
    id: 8,
    stem: '已知某年名义 GDP 为 660 亿元，实际 GDP 为 480 亿元，则该年的 GDP 平减指数为（ ）。',
    options: { A: '72.7', B: '125.0', C: '137.5', D: '180.0' },
    correctKey: 'C',
    rationale: 'GDP 平减指数 = (名义 GDP / 实际 GDP) × 100 = (660 / 480) × 100 = 137.5（课件 p2_59-72）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 7,
  },
  {
    id: 9,
    stem: '若进口汽车价格大幅上涨，对我国 CPI 和 GDP 平减指数的影响是（ ）。',
    options: {
      A: 'CPI 上升，GDP 平减指数不变',
      B: 'CPI 不变，GDP 平减指数上升',
      C: '两者同时上升',
      D: '两者均不变',
    },
    correctKey: 'A',
    rationale: 'CPI 包含进口消费品，GDP 平减指数仅衡量国内生产的最终产品，不含进口品（课件 p2_73-82）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 8,
  },
  {
    id: 10,
    stem: '因经济衰退、总需求不足而导致的失业属于（ ）。',
    options: { A: '摩擦性失业', B: '结构性失业', C: '周期性失业', D: '自愿失业' },
    correctKey: 'C',
    rationale: '周期性失业源于宏观经济衰退与有效需求不足，充分就业即消灭了周期性失业（课件 p2_83-95）。',
    points: 1,
    chapterId: 2,
    recitationQuestionId: 9,
  },
  {
    id: 11,
    stem: '在凯恩斯线性消费函数 C = α + βY（α > 0, 0 < β < 1）中，平均消费倾向 APC 与边际消费倾向 MPC 的关系恒为（ ）。',
    options: { A: 'APC < MPC', B: 'APC = MPC', C: 'APC > MPC', D: '无法确定' },
    correctKey: 'C',
    rationale: 'APC = α/Y + β，因 α > 0 且 Y > 0，恒有 APC > MPC = β（课件 p3_15-28）。',
    points: 1,
    chapterId: 3,
    recitationQuestionId: 11,
  },
  {
    id: 12,
    stem: '若边际消费倾向 MPC = 0.75，则边际储蓄倾向 MPS 为（ ）。',
    options: { A: '0.25', B: '0.75', C: '1.25', D: '4.0' },
    correctKey: 'A',
    rationale: '恒有 MPC + MPS = 1，故 MPS = 1 - 0.75 = 0.25（课件 p3_18-28）。',
    points: 1,
    chapterId: 3,
    recitationQuestionId: 11,
  },
  {
    id: 13,
    stem: '解释消费“由俭入奢易，由奢入俭难”的棘轮效应出自（ ）。',
    options: { A: '凯恩斯绝对收入假说', B: '杜森贝里相对收入假说', C: '莫迪利安尼生命周期假说', D: '弗里德曼永久收入假说' },
    correctKey: 'B',
    rationale: '杜森贝里在相对收入假说中提出示范效应与棘轮效应（课件 p3_30-35）。',
    points: 1,
    chapterId: 3,
    recitationQuestionId: 12,
  },
  {
    id: 14,
    stem: '两部门经济中，当计划产出大于计划总支出（Y > C + I）时，经济中会出现（ ）。',
    options: {
      A: '非意愿存货减少，产出趋于增加',
      B: '非意愿存货增加，产出趋于减少',
      C: '计划投资大于计划储蓄',
      D: '经济处于均衡状态',
    },
    correctKey: 'B',
    rationale: '产出大于总需求导致商品卖不出去、非意愿存货增加，厂商缩减生产使产出下降至均衡水平（课件 p3_39-48）。',
    points: 1,
    chapterId: 3,
    recitationQuestionId: 13,
  },
  {
    id: 15,
    stem: '在三部门定量税经济中，若 MPC = 0.8，则政府购买乘数与税收乘数分别为（ ）。',
    options: { A: '5 和 -5', B: '5 和 -4', C: '4 和 -4', D: '5 和 4' },
    correctKey: 'B',
    rationale: 'kG = 1/(1-0.8) = 5，kT = -0.8/(1-0.8) = -4（课件 p3_65-83）。',
    points: 1,
    chapterId: 3,
    recitationQuestionId: 15,
  },
  {
    id: 16,
    stem: '在定量税三部门经济中，如果政府同时增加 100 亿元购买支出和 100 亿元税收，均衡国民收入将（ ）。',
    options: { A: '不变', B: '增加 100 亿元', C: '减少 100 亿元', D: '增加 500 亿元' },
    correctKey: 'B',
    rationale: '定量税下平衡预算乘数 kB = kG + kT = 1，故 ΔY = 1 × 100 = 100 亿元（课件 p3_76-83）。',
    points: 1,
    chapterId: 3,
    recitationQuestionId: 15,
  },
  {
    id: 17,
    stem: '引入比例所得税（t > 0）后，政府购买乘数与定量税情形相比会（ ）。',
    options: { A: '变大', B: '变小', C: '不变', D: '变为负数' },
    correctKey: 'B',
    rationale: '比例税下分母为 1 - β(1-t) > 1 - β，乘数变小，起到自动稳定器作用（课件 p3_55-75）。',
    points: 1,
    chapterId: 3,
    recitationQuestionId: 14,
  },
  {
    id: 18,
    stem: '在相同利率水平下，投资边际效率曲线（MEI）比资本边际效率曲线（MEC）更（ ）。',
    options: { A: '平缓', B: '陡峭', C: '完全重合', D: '水平' },
    correctKey: 'B',
    rationale: 'MEI 考虑了全社会投资增加推高资本品供给价格的因素，因此对利率变动反应更小、曲线更陡峭（课件 p4_18-30）。',
    points: 1,
    chapterId: 4,
    recitationQuestionId: 17,
  },
  {
    id: 19,
    stem: 'IS 曲线右上方任意一点所对应的产品市场状态是（ ）。',
    options: { A: 'I > S，超额需求', B: 'I < S，超额供给', C: 'I = S，市场均衡', D: 'L > m，货币短缺' },
    correctKey: 'B',
    rationale: 'IS 曲线右上方利率偏高导致投资偏小，表现为 I < S（超额供给）（课件 p4_45-60）。',
    points: 1,
    chapterId: 4,
    recitationQuestionId: 18,
  },
  {
    id: 20,
    stem: '下列哪一项变化会使 IS 曲线向右上方移动？（ ）',
    options: { A: '央行增加货币供给', B: '政府提高税率', C: '政府增加购买支出', D: '居民边际储蓄倾向提高' },
    correctKey: 'C',
    rationale: '扩张性财政政策（增加 G 或减税）使 IS 曲线右移；货币供给变动移动 LM 曲线（课件 p4_63-80）。',
    points: 1,
    chapterId: 4,
    recitationQuestionId: 19,
  },
  {
    id: 21,
    stem: '投资对利率的敏感系数 d 越大，IS 曲线（ ）。',
    options: { A: '越陡峭', B: '越平缓', C: '向左平移', D: '向右平移' },
    correctKey: 'B',
    rationale: 'IS 斜率绝对值为 (1-β)/d，d 越大斜率绝对值越小，IS 越平缓（课件 p4_63-75）。',
    points: 1,
    chapterId: 4,
    recitationQuestionId: 19,
  },
  {
    id: 22,
    stem: '按照凯恩斯流动性偏好理论，货币投机需求是利率的（ ）。',
    options: { A: '增函数', B: '减函数', C: '常数', D: '先增后减函数' },
    correctKey: 'B',
    rationale: '利率越低、债券价格越高，人们预期未来债券跌价风险越大，因此越倾向持有货币，L2 = -hr 为利率减函数（课件 p4_85-95）。',
    points: 1,
    chapterId: 4,
    recitationQuestionId: 20,
  },
  {
    id: 23,
    stem: '当经济处于“流动性陷阱”（凯恩斯区域）时，LM 曲线呈（ ）。',
    options: { A: '水平状', B: '垂直状', C: '向右上方倾斜', D: '向右下方倾斜' },
    correctKey: 'A',
    rationale: '流动性陷阱中 h → ∞，LM 斜率 k/h → 0，呈水平状（课件 p4_99-118）。',
    points: 1,
    chapterId: 4,
    recitationQuestionId: 21,
  },
  {
    id: 24,
    stem: '若名义货币供给 M 不变而一般物价水平 P 上涨，LM 曲线将（ ）。',
    options: { A: '向右下方移动', B: '向左上方移动', C: '保持不变', D: '变得更平缓' },
    correctKey: 'B',
    rationale: 'P 上涨使实际货币供给 m = M/P 减少，LM 曲线向左上方移动（课件 p4_105-115）。',
    points: 1,
    chapterId: 4,
    recitationQuestionId: 22,
  },
  {
    id: 25,
    stem: '下列哪一项不属于财政政策的“自动稳定器”？（ ）',
    options: { A: '累进个人所得税', B: '失业救济金', C: '农产品价格维持制度', D: '政府临时批准的大型基建计划' },
    correctKey: 'D',
    rationale: '临时基建计划属于斟酌使用（相机抉择）的财政政策，不是自动稳定器（课件 p5_1-20）。',
    points: 1,
    chapterId: 5,
    recitationQuestionId: 24,
  },
  {
    id: 26,
    stem: '在 IS-LM 模型中，财政政策的挤出效应在下列哪种情况下最小？（ ）',
    options: {
      A: 'IS 平缓、LM 陡峭',
      B: 'IS 陡峭、LM 平缓',
      C: 'LM 处于古典区域',
      D: '投资对利率极其敏感',
    },
    correctKey: 'B',
    rationale: 'IS 越陡峭（d 小）、LM 越平缓（h 大），利率上升幅度小且对投资打击小，挤出效应最小（课件 p5_45-68）。',
    points: 1,
    chapterId: 5,
    recitationQuestionId: 25,
  },
  {
    id: 27,
    stem: '中央银行最常用、最灵活的货币政策工具是（ ）。',
    options: { A: '调整法定存款准备金率', B: '调整再贴现率', C: '公开市场业务', D: '道义劝告' },
    correctKey: 'C',
    rationale: '公开市场业务具有主动性强、灵活性高、可微调和可逆转的特点（课件 p5_69-80）。',
    points: 1,
    chapterId: 5,
    recitationQuestionId: 28,
  },
  {
    id: 28,
    stem: '当经济面临严重衰退、需要大幅提高产出但希望利率保持相对稳定时，最适宜采用（ ）。',
    options: {
      A: '紧缩财政 + 紧缩货币',
      B: '扩张财政 + 扩张货币',
      C: '扩张财政 + 紧缩货币',
      D: '紧缩财政 + 扩张货币',
    },
    correctKey: 'B',
    rationale: '双扩张使 IS 与 LM 同时右移，产出 Y 大幅增加，利率变动相互抵消而相对稳定（课件 p5_95-109）。',
    points: 1,
    chapterId: 5,
    recitationQuestionId: 29,
  },
  {
    id: 29,
    stem: '总需求曲线（AD）向右下方倾斜的凯恩斯利率效应传导链条是（ ）。',
    options: {
      A: 'P↑ → M/P↓ → r↑ → I↓ → Y↓',
      B: 'P↑ → M/P↑ → r↓ → I↑ → Y↑',
      C: 'P↓ → M/P↓ → r↑ → I↓ → Y↓',
      D: 'P↑ → W/P↑ → N↓ → Y↓',
    },
    correctKey: 'A',
    rationale: '物价上升缩减实际货币供给，推高利率、抑制投资，从而减少总需求产出（课件 p6_1-30）。',
    points: 1,
    chapterId: 6,
    recitationQuestionId: 30,
  },
  {
    id: 30,
    stem: '古典总供给曲线（长期 AS）垂直于潜在产出水平，说明长期中扩张性货币政策会导致（ ）。',
    options: {
      A: '产出增加、物价不变',
      B: '产出不变、物价上涨',
      C: '产出与物价同时增加',
      D: '产出减少、物价下降',
    },
    correctKey: 'B',
    rationale: '长期 AS 垂直于 Yf，AD 右移仅推高一般物价水平，不改变实际产出（货币中性）（课件 p6_37-50）。',
    points: 1,
    chapterId: 6,
    recitationQuestionId: 31,
  },
  {
    id: 31,
    stem: '国际油价暴涨引发国内生产成本普遍上升，在 AD-AS 模型中会导致（ ）。',
    options: {
      A: 'AD 右移，产出与物价齐升',
      B: '短期 AS 左移，产出下降且物价上涨（滞胀）',
      C: '短期 AS 右移，产出上升且物价下降',
      D: 'AD 左移，产出与物价齐降',
    },
    correctKey: 'B',
    rationale: '负向供给冲击使短期 AS 向左上方移动，导致经济停滞与通胀并存（滞胀）（马工程第12章）。',
    points: 1,
    chapterId: 6,
    recitationQuestionId: 34,
  },
  {
    id: 32,
    stem: '根据奥肯定律，若自然失业率为 5%、实际失业率为 7%（奥肯系数为 2），则实际 GDP 低于潜在 GDP 约（ ）。',
    options: { A: '2%', B: '4%', C: '6%', D: '10%' },
    correctKey: 'B',
    rationale: '(Y - Y*)/Y* = -2 × (7% - 5%) = -4%（马工程第13章/蜂考）。',
    points: 1,
    chapterId: 7,
    recitationQuestionId: 35,
  },
  {
    id: 33,
    stem: '未预期到的通货膨胀在收入再分配上通常有利于（ ）。',
    options: { A: '债权人', B: '固定养老金领取者', C: '债务人', D: '固定工资职员' },
    correctKey: 'C',
    rationale: '未预期通胀降低货币实际购买力，减轻了债务人的实际还款负担，有利于债务人而不利于债权人（马工程第13章）。',
    points: 1,
    chapterId: 7,
    recitationQuestionId: 36,
  },
  {
    id: 34,
    stem: '长期菲利普斯曲线是一条（ ）。',
    options: {
      A: '向右下方倾斜的曲线',
      B: '垂直于自然失业率的直线',
      C: '水平直线',
      D: '向右上方倾斜的曲线',
    },
    correctKey: 'B',
    rationale: '长期中通胀预期完全调整，失业率回归自然失业率，通胀与失业不存在替代关系（马工程第13章/蜂考）。',
    points: 1,
    chapterId: 7,
    recitationQuestionId: 37,
  },
  {
    id: 35,
    stem: '在无技术进步的索洛增长模型中，提高储蓄率 s 会导致（ ）。',
    options: {
      A: '稳态人均产出水平提高，长期增长率不变',
      B: '稳态人均产出水平与长期增长率同时提高',
      C: '稳态人均产出水平不变',
      D: '稳态人均资本下降',
    },
    correctKey: 'A',
    rationale: '储蓄率提高带来“水平效应”而非“增长率效应”，长期稳态人均增长率仍由技术进步决定（马工程第14章/蜂考）。',
    points: 1,
    chapterId: 8,
    recitationQuestionId: 39,
  },
  {
    id: 36,
    stem: '在资本完全流动的浮动汇率小型开放经济（蒙代尔-弗莱明模型）中，有效调节总产出的政策是（ ）。',
    options: { A: '财政政策非常有效，货币政策无效', B: '货币政策非常有效，财政政策无效', C: '两者均完全无效', D: '贸易保护政策非常有效' },
    correctKey: 'B',
    rationale: '浮动汇率下货币政策通过汇率贬值刺激净出口非常有效，而财政扩张被本币升值完全挤出（马工程第15章）。',
    points: 1,
    chapterId: 8,
    recitationQuestionId: 40,
  },
];

// ==================== 2. 填空题（30题，1分/题） ====================
export const fillInQuestions: FillInQuestion[] = [
  { id: 1, stem: '微观经济学解决资源配置问题，宏观经济学解决_____问题。', answers: ['资源利用'], points: 1, chapterId: 1, recitationQuestionId: 1, explanation: '课件 p1_38-45。' },
  { id: 2, stem: '宏观经济学的中心理论是_____决定理论。', answers: ['国民收入'], points: 1, chapterId: 1, recitationQuestionId: 1, explanation: '课件 p1_38-45。' },
  { id: 3, stem: 'GDP 遵循_____原则，GNP 遵循国民原则。', answers: ['国土'], points: 1, chapterId: 2, recitationQuestionId: 4, explanation: '课件 p2_10-18。' },
  { id: 4, stem: '支出法核算 GDP 的基本公式为 GDP = C + I + G + _____。', answers: ['NX', 'X-M', '净出口'], points: 1, chapterId: 2, recitationQuestionId: 5, explanation: '课件 p2_38-58。' },
  { id: 5, stem: '政府转移支付因为没有对应当期商品与劳务生产，_____（计入/不计入）GDP。', answers: ['不计入'], points: 1, chapterId: 2, recitationQuestionId: 5, explanation: '课件 p2_46-52。' },
  { id: 6, stem: '国内生产总值减去_____等于国内生产净值（NDP）。', answers: ['折旧', '资本折旧'], points: 1, chapterId: 2, recitationQuestionId: 6, explanation: '课件 p2_20-35。' },
  { id: 7, stem: 'GDP 平减指数等于名义 GDP 与_____的比率乘以 100。', answers: ['实际GDP'], points: 1, chapterId: 2, recitationQuestionId: 7, explanation: '课件 p2_59-72。' },
  { id: 8, stem: '充分就业是指消灭了_____失业，实际失业率等于自然失业率。', answers: ['周期性'], points: 1, chapterId: 2, recitationQuestionId: 9, explanation: '课件 p2_83-95。' },
  { id: 9, stem: '在凯恩斯消费与储蓄函数中，恒有 MPC + MPS = _____。', answers: ['1'], points: 1, chapterId: 3, recitationQuestionId: 11, explanation: '课件 p3_18-28。' },
  { id: 10, stem: '杜森贝里相对收入假说提出了示范效应和_____效应。', answers: ['棘轮'], points: 1, chapterId: 3, recitationQuestionId: 12, explanation: '课件 p3_30-35。' },
  { id: 11, stem: '两部门经济均衡国民收入决定的等价条件是计划投资等于计划_____。', answers: ['储蓄'], points: 1, chapterId: 3, recitationQuestionId: 13, explanation: '课件 p3_39-48。' },
  { id: 12, stem: '定量税三部门经济中，政府购买与税收等额增加时的平衡预算乘数恒等于_____。', answers: ['1'], points: 1, chapterId: 3, recitationQuestionId: 15, explanation: '课件 p3_76-83。' },
  { id: 13, stem: '若两部门经济边际消费倾向 MPC = 0.8，则投资乘数为_____。', answers: ['5'], points: 1, chapterId: 3, recitationQuestionId: 15, explanation: 'kI = 1/(1-0.8) = 5。' },
  { id: 14, stem: '在投资理论中，企业愿意进行投资的条件是资本边际效率（MEC）_____市场利率。', answers: ['大于', '高于'], points: 1, chapterId: 4, recitationQuestionId: 17, explanation: '课件 p4_10-25。' },
  { id: 15, stem: 'IS 曲线描述的是_____市场达到均衡时利率与国民收入的组合。', answers: ['产品'], points: 1, chapterId: 4, recitationQuestionId: 18, explanation: '课件 p4_36-62。' },
  { id: 16, stem: '凯恩斯认为人们持有货币的三大动机是交易动机、预防动机和_____动机。', answers: ['投机'], points: 1, chapterId: 4, recitationQuestionId: 20, explanation: '课件 p4_81-95。' },
  { id: 17, stem: '当利率低至极限、货币投机需求弹性无穷大时，经济陷入_____陷阱。', answers: ['流动性', '凯恩斯'], points: 1, chapterId: 4, recitationQuestionId: 20, explanation: '课件 p4_92-98。' },
  { id: 18, stem: 'LM 曲线处于垂直的古典区域时，_____政策完全有效而财政政策完全无效。', answers: ['货币'], points: 1, chapterId: 4, recitationQuestionId: 21, explanation: '课件 p4_99-118。' },
  { id: 19, stem: '宏观经济政策的四大目标是充分就业、物价稳定、经济增长和_____。', answers: ['国际收支平衡'], points: 1, chapterId: 5, recitationQuestionId: 24, explanation: '课件 p5_1-15。' },
  { id: 20, stem: '政府扩张性财政支出推高利率并减少私人投资的现象称为_____效应。', answers: ['挤出'], points: 1, chapterId: 5, recitationQuestionId: 25, explanation: '课件 p5_45-68。' },
  { id: 21, stem: '基础货币（高能货币）等于流通中现金与商业银行_____之和。', answers: ['准备金'], points: 1, chapterId: 5, recitationQuestionId: 27, explanation: '课件 p5_23-38。' },
  { id: 22, stem: '中央银行三大常规货币政策工具是法定存款准备金率、再贴现率和_____。', answers: ['公开市场业务'], points: 1, chapterId: 5, recitationQuestionId: 28, explanation: '课件 p5_69-80。' },
  { id: 23, stem: '当 IS 曲线越_____、LM 曲线越陡峭时，货币政策效果越大。', answers: ['平缓'], points: 1, chapterId: 5, recitationQuestionId: 28, explanation: '课件 p5_80-94。' },
  { id: 24, stem: '总需求曲线向右下方倾斜的三大效应是利率效应、_____效应和汇率效应。', answers: ['财富', '实际余额', '庇古'], points: 1, chapterId: 6, recitationQuestionId: 30, explanation: '课件 p6_1-30。' },
  { id: 25, stem: '凯恩斯总供给曲线呈水平状（反 L 形），其微观假设是存在货币幻觉与货币工资_____。', answers: ['刚性'], points: 1, chapterId: 6, recitationQuestionId: 31, explanation: '课件 p6_42-54。' },
  { id: 26, stem: '经济停滞（高失业）与通货膨胀同时并存的现象称为_____。', answers: ['滞胀'], points: 1, chapterId: 6, recitationQuestionId: 34, explanation: '马工程第12章。' },
  { id: 27, stem: '根据奥肯定律，实际失业率每高于自然失业率 1 个百分点，实际 GDP 约低于潜在 GDP _____个百分点。', answers: ['2'], points: 1, chapterId: 7, recitationQuestionId: 35, explanation: '马工程第13章/蜂考。' },
  { id: 28, stem: '长期菲利普斯曲线是一条垂直于_____的直线。', answers: ['自然失业率'], points: 1, chapterId: 7, recitationQuestionId: 37, explanation: '马工程第13章/蜂考。' },
  { id: 29, stem: '索洛增长模型中，使稳态人均消费最大化的资本黄金律条件是 MPK = _____。', answers: ['n+δ', 'n + δ'], points: 1, chapterId: 8, recitationQuestionId: 39, explanation: '马工程第14章/蜂考。' },
  { id: 30, stem: '蒙代尔-弗莱明模型表明，在资本完全流动的_____汇率制下，财政政策非常有效而货币政策完全无效。', answers: ['固定'], points: 1, chapterId: 8, recitationQuestionId: 40, explanation: '马工程第15章。' },
];

// ==================== 3. 计算与模型分析题（10题，10分/题） ====================
export const calculationQuestions: CalculationQuestion[] = [
  {
    id: 1,
    chapterId: 2,
    title: '支出法核算 GDP 与五大国民收入指标换算',
    question: '已知某国某年经济数据（亿美元）：个人消费 C = 500，总投资 I = 150，政府购买 G = 200，出口 X = 80，进口 M = 60，折旧 = 50，间接税 = 40，政府转移支付 = 30，公司未分配利润 = 20，个人所得税 = 70。求 GDP、NDP、NI、PI、DPI。',
    totalPoints: 10,
    recitationQuestionId: 6,
    sampleAnswer: `1. **支出法求 GDP**（2分）：$$GDP = C + I + G + (X - M) = 500 + 150 + 200 + (80 - 60) = 870\\text{（亿美元）}$$
2. **求 NDP**（2分）：$$NDP = GDP - \\text{折旧} = 870 - 50 = 820\\text{（亿美元）}$$
3. **求 NI**（2分）：$$NI = NDP - \\text{间接税} = 820 - 40 = 780\\text{（亿美元）}$$
4. **求 PI**（2分）：$$PI = NI - \\text{公司未分配利润} + \\text{政府转移支付} = 780 - 20 + 30 = 790\\text{（亿美元）}$$
5. **求 DPI**（2分）：$$DPI = PI - \\text{个人所得税} = 790 - 70 = 720\\text{（亿美元）}$$`,
    rubricPoints: [
      { point: '支出法正确算出 GDP = 870（不含转移支付）', score: 2 },
      { point: '正确扣除折旧算出 NDP = 820', score: 2 },
      { point: '正确扣除间接税算出 NI = 780', score: 2 },
      { point: '正确算出 PI = 790', score: 2 },
      { point: '正确扣除个税算出 DPI = 720', score: 2 },
    ],
  },
  {
    id: 2,
    chapterId: 2,
    title: '名义 GDP、实际 GDP 与 GDP 平减指数计算',
    question: '某经济体只生产面包和牛奶。2023年（基期）：面包 100 个（2 元/个），牛奶 50 瓶（4 元/瓶）；2024年：面包 120 个（3 元/个），牛奶 60 瓶（5 元/瓶）。求 2024 年名义 GDP、实际 GDP、GDP 平减指数及通货膨胀率。',
    totalPoints: 10,
    recitationQuestionId: 7,
    sampleAnswer: `1. **2024 年名义 GDP**（2.5分）：\\(120 \\times 3 + 60 \\times 5 = 660\\) 元。
2. **2024 年实际 GDP**（2.5分）：\\(120 \\times 2 + 60 \\times 4 = 480\\) 元。
3. **2024 年 GDP 平减指数**（2.5分）：$$\\frac{660}{480} \\times 100 = 137.5$$
4. **2024 年通货膨胀率**（2.5分）：$$\\frac{137.5 - 100}{100} \\times 100\\% = 37.5\\%$$`,
    rubricPoints: [
      { point: '按当期价算出名义 GDP = 660', score: 3 },
      { point: '按基期价算出实际 GDP = 480', score: 3 },
      { point: '正确求出平减指数 137.5 与通胀率 37.5%', score: 4 },
    ],
  },
  {
    id: 3,
    chapterId: 3,
    title: '三部门定量税均衡国民收入与乘数求解',
    question: '已知三部门经济中 C = 100 + 0.8Yd，I = 150，G = 200，定量税 T = 100，转移支付 TR = 50。求：（1）均衡国民收入 Y*；（2）政府购买乘数、税收乘数与转移支付乘数；（3）若充分就业产出 Yf = 2200，应增加多少政府购买？',
    totalPoints: 10,
    recitationQuestionId: 15,
    sampleAnswer: `1. **均衡国民收入**（4分）：\\(Y_d = Y - 100 + 50 = Y - 50\\)，代入 \\(Y = 100 + 0.8(Y - 50) + 150 + 200\\)，解得 \\(Y^* = 2050\\)。
2. **三大乘数**（3分）：\\(k_G = 5\\)，\\(k_T = -4\\)，\\(k_{TR} = 4\\)。
3. **所需增支**（3分）：\\(\\Delta Y = 2200 - 2050 = 150\\)，故 \\(\\Delta G = 150 / 5 = 30\\)。`,
    rubricPoints: [
      { point: '正确列出可支配收入并求出 Y* = 2050', score: 4 },
      { point: '正确求出 kG=5, kT=-4, kTR=4', score: 3 },
      { point: '正确求出 ΔG = 30', score: 3 },
    ],
  },
  {
    id: 4,
    chapterId: 3,
    title: '三部门比例税均衡国民收入与乘数计算',
    question: '已知三部门经济中 C = 80 + 0.75Yd，I = 120，G = 160，比例税 T = 0.2Y。求均衡国民收入 Y* 及比例税下的政府购买乘数。',
    totalPoints: 10,
    recitationQuestionId: 14,
    sampleAnswer: `1. **消费函数展开**（3分）：\\(Y_d = 0.8Y \\implies C = 80 + 0.6Y\\)。
2. **均衡国民收入**（4分）：\\(Y = 80 + 0.6Y + 120 + 160 \\implies 0.4Y = 360 \\implies Y^* = 900\\)。
3. **比例税政府购买乘数**（3分）：$$k_G = \\frac{1}{1 - 0.75(1 - 0.2)} = 2.5$$`,
    rubricPoints: [
      { point: '正确处理比例税得 C = 80 + 0.6Y', score: 3 },
      { point: '正确求出均衡收入 Y* = 900', score: 4 },
      { point: '正确求出比例税政府购买乘数 kG = 2.5', score: 3 },
    ],
  },
  {
    id: 5,
    chapterId: 4,
    title: 'IS-LM 模型联立求解产品与货币市场共同均衡',
    question: '已知 C = 100 + 0.8Y，I = 150 - 6r，实际货币供给 m = 150，货币需求 L = 0.2Y - 4r。求 IS 方程、LM 方程及共同均衡的利率 r* 与收入 Y*。',
    totalPoints: 10,
    recitationQuestionId: 23,
    sampleAnswer: `1. **IS 方程**（3分）：由 \\(Y = 100 + 0.8Y + 150 - 6r\\) 得 \\(Y = 1250 - 30r\\)。
2. **LM 方程**（3分）：由 \\(0.2Y - 4r = 150\\) 得 \\(Y = 750 + 20r\\)。
3. **联立求解**（4分）：\\(1250 - 30r = 750 + 20r \\implies r^* = 10, \\; Y^* = 950\\)。`,
    rubricPoints: [
      { point: '正确推导 IS 方程 Y = 1250 - 30r', score: 3 },
      { point: '正确推导 LM 方程 Y = 750 + 20r', score: 3 },
      { point: '正确联立求出 r* = 10, Y* = 950', score: 4 },
    ],
  },
  {
    id: 6,
    chapterId: 5,
    title: 'IS-LM 框架下财政扩张与挤出效应量化计算',
    question: '在题 5 基础上（IS: Y=1250-30r, LM: Y=750+20r, 原均衡 Y*=950, r*=10），若政府增加购买支出 G = 50，求新均衡 (Y1, r1) 及财政挤出效应的大小。',
    totalPoints: 10,
    recitationQuestionId: 25,
    sampleAnswer: `1. **新 IS 方程**（3分）：\\(Y = 1500 - 30r\\)。
2. **新均衡点**（3分）：联立 \\(1500 - 30r = 750 + 20r \\implies r_1 = 15, \\; Y_1 = 1050\\)。
3. **挤出效应量化**（4分）：利率不变时理论增幅 \\(\\Delta Y_{\\text{理论}} = 50 \\times 5 = 250\\)；实际增幅 \\(\\Delta Y_{\\text{实际}} = 1050 - 950 = 100\\)；故被利率上升挤出的产出为 \\(250 - 100 = 150\\)。`,
    rubricPoints: [
      { point: '正确求出新 IS 方程与新均衡 r1=15, Y1=1050', score: 6 },
      { point: '正确计算利率不变理论增幅 250 与挤出产出 150', score: 4 },
    ],
  },
  {
    id: 7,
    chapterId: 5,
    title: '完整货币乘数与货币供给量计算',
    question: '已知法定存款准备金率 rd = 10%，超额准备金率 re = 5%，现金漏损率 rc = 10%，基础货币 H = 2000 亿元。求货币乘数 km 与货币供给量 M；若央行下调 rd 至 5%，其他条件不变，M 增加多少？',
    totalPoints: 10,
    recitationQuestionId: 27,
    sampleAnswer: `1. **原货币乘数与供给**（5分）：$$k_m = \\frac{1 + 0.10}{0.10 + 0.05 + 0.10} = 4.4, \\quad M = 4.4 \\times 2000 = 8800\\text{（亿元）}$$
2. **下调 rd 至 5% 后**（5分）：$$k_m' = \\frac{1.10}{0.05 + 0.05 + 0.10} = 5.5, \\quad M' = 5.5 \\times 2000 = 11000\\text{（亿元）}$$，货币供给增加 **2200 亿元**。`,
    rubricPoints: [
      { point: '正确求出原货币乘数 4.4 与货币供给 8800 亿元', score: 5 },
      { point: '正确求出新货币乘数 5.5 与增量 2200 亿元', score: 5 },
    ],
  },
  {
    id: 8,
    chapterId: 6,
    title: '由 IS-LM 模型推导总需求曲线(AD)方程',
    question: '已知 IS 方程 Y = 1250 - 30r，名义货币供给 M = 300，货币需求 L = 0.2Y - 4r。推导总需求曲线 AD 方程，并计算 P = 1 与 P = 2 时的均衡产出。',
    totalPoints: 10,
    recitationQuestionId: 30,
    sampleAnswer: `1. **含物价的 LM 方程**（3分）：\\(0.2Y - 4r = 300/P \\implies r = 0.05Y - 75/P\\)。
2. **消去 r 得 AD 方程**（4分）：代入 IS 得 \\(Y = 1250 - 1.5Y + 2250/P \\implies Y = 500 + \\frac{900}{P}\\)。
3. **代入计算**（3分）：\\(P = 1\\) 时 \\(Y = 1400\\)；\\(P = 2\\) 时 \\(Y = 950\\)。`,
    rubricPoints: [
      { point: '正确写出含物价水平 P 的 LM 方程', score: 3 },
      { point: '正确消元得到 AD 方程 Y = 500 + 900/P', score: 4 },
      { point: '正确算出 P=1 时 Y=1400，P=2 时 Y=950', score: 3 },
    ],
  },
  {
    id: 9,
    chapterId: 7,
    title: '奥肯定律与菲利普斯曲线联合计算',
    question: '已知某国自然失业率 u* = 5%，潜在产出 Y* = 10000 亿元（奥肯系数 α = 2），短期菲利普斯曲线为 π = πe - 0.5(u - 5%)，当前 πe = 3%。若实际失业率降至 3%，求实际产出 Y 与短期通胀率 π。',
    totalPoints: 10,
    recitationQuestionId: 37,
    sampleAnswer: `1. **由奥肯定律求实际产出**（5分）：$$\\frac{Y - 10000}{10000} = -2 \\times (3\\% - 5\\%) = +4\\% \\implies Y = 10400\\text{（亿元）}$$
2. **由短期菲利普斯曲线求通胀率**（5分）：$$\\pi = 3\\% - 0.5 \\times (3\\% - 5\\%) = 4\\%$$`,
    rubricPoints: [
      { point: '正确应用奥肯定律求出实际产出 10400 亿元', score: 5 },
      { point: '正确应用菲利普斯曲线求出通胀率 4%', score: 5 },
    ],
  },
  {
    id: 10,
    chapterId: 8,
    title: '索洛增长模型稳态与资本黄金律求解',
    question: '在无技术进步的索洛模型中，人均生产函数 y = k^(1/2)，储蓄率 s = 0.3，人口增长率 n = 0.02，折旧率 δ = 0.08。求：（1）稳态 k* 与 y*；（2）黄金律资本 k_gold 与黄金律储蓄率 s_gold。',
    totalPoints: 10,
    recitationQuestionId: 39,
    sampleAnswer: `1. **稳态求解**（5分）：\\(0.3\\sqrt{k^*} = 0.1k^* \\implies k^* = 9, \\; y^* = 3\\)。
2. **黄金律求解**（5分）：\\(MPK = \\frac{1}{2}k^{-1/2} = 0.1 \\implies k_{\\text{gold}} = 25, \\; y_{\\text{gold}} = 5\\)，黄金律储蓄率 \\(s_{\\text{gold}} = \\frac{0.1 \\times 25}{5} = 0.5\\)。`,
    rubricPoints: [
      { point: '正确求出稳态 k* = 9, y* = 3', score: 5 },
      { point: '正确求出黄金律 k_gold = 25 与 s_gold = 0.5', score: 5 },
    ],
  },
];

// ==================== 4. 简答题（16题，6-7分/题） ====================
const rawShortAnswers: Array<{ id: number; chapterId: number; question: string; totalPoints: number; sampleAnswer: string }> = [
  { id: 1, chapterId: 1, question: '简述宏观经济学与微观经济学的主要区别。', totalPoints: 6, sampleAnswer: '1. 研究对象：微观研究单个经济单位，宏观研究国民经济总体；\n2. 解决核心问题：微观解决资源配置，宏观解决资源利用；\n3. 中心理论与方法：微观以价格理论为中心（个量分析），宏观以国民收入决定理论为中心（总量分析）；\n4. 基本假设：微观假设市场出清，宏观假设存在失业与资源闲置。' },
  { id: 2, chapterId: 2, question: '简述国内生产总值（GDP）的含义及其核算中应注意的关键点。', totalPoints: 6, sampleAnswer: '1. 含义：一国或地区一定时期内运用生产要素生产的全部最终产品与劳务的市场价值；\n2. 关键点：① 仅计最终产品，剔除中间产品；② 流量概念，仅计当期新生产，不含二手交易；③ 市场价值，不含非市场家务劳动；④ 遵循国土原则（区分 GNP 国民原则）。' },
  { id: 3, chapterId: 2, question: '简述 CPI 与 GDP 平减指数的主要区别。', totalPoints: 6, sampleAnswer: '1. 商品范围：GDP 平减指数涵盖国内全部最终产品（不含进口品）；CPI 仅涵盖居民固定消费篮子（包含进口消费品）；\n2. 权重方式：CPI 为固定权重（拉氏指数），易高估生活成本；GDP 平减指数为当期变动权重（帕氏指数）。' },
  { id: 4, chapterId: 2, question: '简述失业的三种基本类型及“充分就业”的含义。', totalPoints: 6, sampleAnswer: '1. 摩擦性失业（正常流动搜寻）；\n2. 结构性失业（技能与岗位不匹配）；\n3. 周期性失业（总需求不足与经济衰退）；\n4. 充分就业并非零失业，而是消灭周期性失业、仅剩自然失业率的状态。' },
  { id: 5, chapterId: 3, question: '简述杜森贝里相对收入假说、生命周期假说与永久收入假说的核心观点。', totalPoints: 6, sampleAnswer: '1. 相对收入假说：提出示范效应（攀比）与棘轮效应（由奢入俭难）；\n2. 生命周期假说：理性人根据一生预期总收入平滑各期消费；\n3. 永久收入假说：消费主要取决于长期稳定的永久收入，短期临时收入变动影响有限。' },
  { id: 6, chapterId: 3, question: '为什么政府购买乘数大于税收乘数的绝对值？', totalPoints: 6, sampleAnswer: '1. 政府购买增加 ΔG 直接全部进入首轮总需求，经乘数放大为 ΔG/(1-β)；\n2. 减税 ΔT 首先增加居民可支配收入，居民只将其中 β 部分用于消费，其余 (1-β) 被储蓄漏出，故首轮需求增量仅为 βΔT，总效果为 βΔT/(1-β)，小于政府购买乘数。' },
  { id: 7, chapterId: 4, question: '简述 IS 曲线的斜率决定因素及引起 IS 曲线移动的主要原因。', totalPoints: 6, sampleAnswer: '1. 斜率决定因素：投资对利率敏感度 d 越大、边际消费倾向 β 越大，IS 越平缓；边际税率 t 越大，IS 越陡峭；\n2. 移动因素：自发消费/投资增加、扩张性财政政策（增支或减税）使 IS 右移；反之左移。' },
  { id: 8, chapterId: 4, question: '简述凯恩斯货币需求的三大动机及“流动性陷阱”的含义。', totalPoints: 7, sampleAnswer: '1. 交易动机与预防动机（收入的增函数 L1 = kY）；\n2. 投机动机（利率的减函数 L2 = -hr）；\n3. 流动性陷阱：利率极低时人们预期债券只跌不涨，投机货币需求弹性无穷大，增发货币全部被窖藏，货币政策失效。' },
  { id: 9, chapterId: 4, question: '简述 LM 曲线的三个区域及其对应的政策有效性。', totalPoints: 7, sampleAnswer: '1. 凯恩斯区域（水平段）：利率极低，财政政策完全有效、货币政策完全无效；\n2. 古典区域（垂直段）：利率极高，货币政策完全有效、财政政策完全无效（100% 挤出）；\n3. 中间区域（向右上方倾斜）：财政与货币政策均有效。' },
  { id: 10, chapterId: 5, question: '简述财政政策“自动稳定器”的主要构成及其作用机制。', totalPoints: 6, sampleAnswer: '1. 主要构成：累进所得税、政府转移支付（失业救济）、农产品价格维持制度；\n2. 机制：衰退时税收自动减少、救济金自动增加以托底需求；过热时税收自动增加、救济金减少以抑制需求，无需政府额外立法。' },
  { id: 11, chapterId: 5, question: '什么是财政政策的挤出效应？哪些因素决定挤出效应的大小？', totalPoints: 7, sampleAnswer: '1. 含义：政府扩张性支出推高利率进而挤占私人投资的现象；\n2. 决定因素：支出乘数越大、货币需求对收入敏感度 k 越大、货币需求对利率敏感度 h 越小（LM 越陡）、投资对利率敏感度 d 越大（IS 越平缓），挤出效应越大。' },
  { id: 12, chapterId: 5, question: '简述中央银行三大常规货币政策工具及其操作方向。', totalPoints: 6, sampleAnswer: '1. 公开市场业务：买入债券投放货币（扩张），卖出回笼（紧缩）；\n2. 法定存款准备金率：下调扩大货币乘数（扩张），上调紧缩；\n3. 再贴现率：下调降低银行借款成本（扩张），上调紧缩。' },
  { id: 13, chapterId: 6, question: '简述总需求曲线（AD）向右下方倾斜的三大效应。', totalPoints: 6, sampleAnswer: '1. 利率效应（凯恩斯效应）：P↑ → M/P↓ → r↑ → I↓ → Y↓；\n2. 财富/实际余额效应（庇古效应）：P↑ → 实际货币财富缩水 → C↓ → Y↓；\n3. 汇率效应（蒙代尔-弗莱明效应）：P↑ → r↑ → 本币升值 → NX↓ → Y↓。' },
  { id: 14, chapterId: 6, question: '比较古典、凯恩斯与常规三种总供给曲线（AS）的形状与政策含义。', totalPoints: 7, sampleAnswer: '1. 古典 AS（垂直线）：长期工资价格完全弹性，需求政策只变物价不变产出；\n2. 凯恩斯 AS（水平/反 L 形）：萧条期工资刚性，扩张需求可增产不涨价；\n3. 常规短期 AS（向右上方倾斜）：短期黏性，扩张需求使产出与物价同升。' },
  { id: 15, chapterId: 7, question: '简述短期菲利普斯曲线与长期菲利普斯曲线的区别及政策含义。', totalPoints: 7, sampleAnswer: '1. 短期菲利普斯曲线向右下方倾斜：通胀预期固定，政府可用较高通胀换取较低失业；\n2. 长期菲利普斯曲线垂直于自然失业率：预期完全调整后，通胀与失业无替代关系，持续扩张只会推高通胀。' },
  { id: 16, chapterId: 8, question: '简述索洛增长模型中储蓄率提高对稳态产出水平与长期增长率的不同影响。', totalPoints: 6, sampleAnswer: '1. 水平效应：提高储蓄率 s 会提高稳态人均资本 k* 与人均产出 y* 水平；\n2. 增长率效应：由于资本边际报酬递减，储蓄率提高仅在过渡期加快增速，不改变长期稳态增长率（长期人均增速仅由技术进步率 g 决定）。' },
];

export const shortAnswerQuestions: ShortAnswerQuestion[] = rawShortAnswers.map((q) => ({
  ...q,
  points: q.totalPoints,
  rubricPoints: [
    { point: '核心概念与理论依据表述准确', score: Math.floor(q.totalPoints / 2) },
    { point: '分点逻辑完整、关键机制无遗漏', score: q.totalPoints - Math.floor(q.totalPoints / 2) },
  ],
}));

// ==================== 5. 论述题（6题，20分/题） ====================
export const essayQuestions: EssayQuestion[] = [
  {
    id: 1,
    chapterId: 5,
    topicCategory: 'monetary-policy',
    title: 'IS-LM 框架下财政与货币政策效果及混合搭配',
    chapterRange: '第4-5章',
    question: '结合 IS-LM 模型，系统论述财政政策与货币政策的作用机制、影响各自效果的关键因素，以及在不同宏观经济形势下两种政策的混合搭配策略。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `1. **IS-LM 模型框架与传导机制**（6分）：
   - 财政政策通过移动 IS 曲线影响均衡产出与利率（扩张财政使 IS 右移，\\(Y\\uparrow, r\\uparrow\\)，伴随挤出效应）；
   - 货币政策通过移动 LM 曲线影响均衡产出与利率（扩张货币使 LM 右移，\\(r\\downarrow, I\\uparrow, Y\\uparrow\\)）。
2. **决定政策效果的关键因素**（6分）：
   - 财政政策效果：IS 越陡峭（\\(d\\) 小）、LM 越平缓（\\(h\\) 大），挤出效应越小，财政政策越有效（凯恩斯陷阱中完全有效）；
   - 货币政策效果：IS 越平缓（\\(d\\) 大）、LM 越陡峭（\\(h\\) 小），货币政策越有效（古典区域中完全有效）。
3. **四种政策混合搭配与现实应用**（8分）：
   - **双扩张**：严重萧条期大幅拉动产出，利率相对稳定；
   - **双紧缩**：严重通胀期强力降温；
   - **扩张财政 + 紧缩货币**：保公共支出同时抑制通胀（利率大升）；
   - **紧缩财政 + 扩张货币**：压缩赤字同时降低利率刺激私人投资。`,
    rubric: {
      theory: { desc: '准确界定 IS-LM 均衡框架与双政策传导链条', score: 4 },
      mechanism: { desc: '清晰阐明斜率参数 d、h、k 对政策效果与挤出效应的影响', score: 8 },
      practice: { desc: '完整分析四种混合搭配在萧条/通胀等情景下的适用性', score: 6 },
      conclusion: { desc: '总结宏观调控需兼顾产出、利率与政策协调', score: 2 },
    },
  },
  {
    id: 2,
    chapterId: 6,
    topicCategory: 'monetary-policy',
    title: 'AD-AS 模型下的需求冲击、长期中性与滞胀治理',
    chapterRange: '第5-6章',
    question: '运用 AD-AS 模型，全面分析扩张性总需求政策（如积极财政或宽松货币）在短期和长期的动态影响，并说明负向供给冲击为何会导致“滞胀”及治理对策。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `1. **扩张性需求政策的短期效应**（5分）：AD 右移沿短期 AS 上行，短期内产出 \\(Y\\) 超越潜在产出 \\(Y_f\\)、就业增加，同时物价 \\(P\\) 上涨。
2. **长期自动调整与货币中性**（5分）：过度就业推高名义工资与生产成本，短期 AS 左移，最终产出回归 \\(Y_f\\)，物价永久性上升，长期呈现货币中性。
3. **负向供给冲击与滞胀机理**（5分）：能源/原料暴涨使短期 AS 向左上方移动，导致 \\(Y\\downarrow\\)（停滞）与 \\(P\\uparrow\\)（通胀）并存。
4. **治理对策**（5分）：单一需求管理面临“救就业则加剧通胀、抑通胀则加深衰退”的两难，根本出路在于**供给侧结构性改革与供给管理政策**（减税降费、鼓励技术创新、优化产业链）。`,
    rubric: {
      theory: { desc: '准确交代 AD 与短期/长期 AS 曲线假设', score: 4 },
      mechanism: { desc: '清晰推导需求扩张的短期增产与长期回归潜在产出过程', score: 8 },
      practice: { desc: '准确刻画负向供给冲击引发滞胀的机制与政策两难', score: 6 },
      conclusion: { desc: '提出以供给管理破除滞胀的核心结论', score: 2 },
    },
  },
  {
    id: 3,
    chapterId: 7,
    topicCategory: 'monetary-policy',
    title: '通货膨胀成因、再分配效应与菲利普斯曲线权衡',
    chapterRange: '第6-7章',
    question: '试论通货膨胀的成因类型、社会经济影响，并结合附加预期的菲利普斯曲线论述治理通货膨胀的政策权衡。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `1. **通胀三大成因**（6分）：需求拉动型（AD 右移）、成本推动型（AS 左移）、结构性通胀（部门生产率差异与工资攀比）。
2. **经济与再分配效应**（6分）：未预期通胀有利于债务人、雇主与政府，损害债权人与固定收入群体；扭曲价格信号、增加菜单成本与鞋底成本。
3. **菲利普斯曲线与反通胀权衡**（8分）：短期内降低通胀需付出失业上升的代价（牺牲率）；长期中需通过建立央行公信力锚定通胀预期 \\(\\pi^e\\)，使短期菲利普斯曲线下移，从而以更小产出损失实现物价稳定。`,
    rubric: {
      theory: { desc: '准确区分需求拉动、成本推动与结构性通胀', score: 4 },
      mechanism: { desc: '深入分析收入再分配效应与短/长期菲利普斯曲线差异', score: 8 },
      practice: { desc: '结合预期管理与央行公信力提出反通胀策略', score: 6 },
      conclusion: { desc: '结论简明有力、逻辑闭环', score: 2 },
    },
  },
  {
    id: 4,
    chapterId: 3,
    topicCategory: 'financial-regulation',
    title: '国民收入核算、消费理论与扩大内需的乘数机理',
    chapterRange: '第2-3章',
    question: '从国民收入核算恒等式出发，结合凯恩斯消费函数与乘数理论，论述扩大内需（消费与投资）对稳增长的机理与政策着力点。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `1. **支出法恒等式与有效需求原理**（5分）：\\(Y = C + I + G + NX\\)，短期萧条下总需求决定均衡产出。
2. **消费理论与提升 MPC**（5分）：结合凯恩斯消费函数与生命周期/永久收入假说，完善社会保障、提高居民永久收入预期才能有效提升消费倾向。
3. **乘数效应对比**（5分）：\\(k_G = k_I > k_{TR} = |k_T|\\)，政府有效投资与精准转移支付能通过连锁消费放大总需求。
4. **现实政策着力点**（5分）：稳就业增收入、降低预防性储蓄动机、发挥政府投资对民间投资的撬动作用。`,
    rubric: {
      theory: { desc: '准确写出支出法恒等式与消费函数理论', score: 4 },
      mechanism: { desc: '清晰比较各类乘数大小与传导逻辑', score: 8 },
      practice: { desc: '结合社保、永久收入预期提出扩大内需着力点', score: 6 },
      conclusion: { desc: '总结消费与投资协同拉动内需的意义', score: 2 },
    },
  },
  {
    id: 5,
    chapterId: 8,
    topicCategory: 'financial-regulation',
    title: '索洛增长模型、黄金律与全要素生产率驱动',
    chapterRange: '第8章',
    question: '结合增长核算方程与索洛新古典增长模型，论述决定一国经济长期增长的核心因素及我国推动高质量发展（全要素生产率提升）的经济学依据。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `1. **增长核算方程**（5分）：\\(\\frac{\\Delta Y}{Y} = \\frac{\\Delta A}{A} + \\alpha \\frac{\\Delta K}{K} + (1-\\alpha)\\frac{\\Delta L}{L}\\)，拆解资本、劳动与全要素生产率（TFP）贡献。
2. **索洛模型稳态与资本边际报酬递减**（7分）：单纯依靠高储蓄与资本堆积只能提高稳态水平，无法维持永久高速增长；长期人均产出增长率完全取决于技术进步率 \\(g\\)。
3. **资本黄金律与高质量发展启示**（8分）：避免过度投资导致人均消费偏离黄金律；转向创新驱动、人力资本投资与制度改革以持续提升 TFP。`,
    rubric: {
      theory: { desc: '准确列出增长核算方程与索洛稳态条件', score: 4 },
      mechanism: { desc: '讲透储蓄率“水平效应”与技术进步“增长率效应”的区别', score: 8 },
      practice: { desc: '结合资本黄金律与创新驱动阐释高质量发展', score: 6 },
      conclusion: { desc: '总结长期增长归根结底依赖全要素生产率提升', score: 2 },
    },
  },
  {
    id: 6,
    chapterId: 8,
    topicCategory: 'financial-regulation',
    title: '蒙代尔-弗莱明模型与三元悖论下的开放宏观政策',
    chapterRange: '第5,8章',
    question: '结合蒙代尔-弗莱明模型与“三元悖论”，分析开放经济条件下固定汇率制与浮动汇率制中财政政策与货币政策效果的差异。',
    points: 20,
    totalPoints: 20,
    sampleAnswer: `1. **三元悖论核心框架**（5分）：固定汇率、资本自由流动与独立货币政策三者不可兼得。
2. **浮动汇率下的政策效果**（7分）：货币政策通过利率下降→资本流出→本币贬值→净出口增加大幅拉动产出；财政扩张则引发升值完全挤出净出口而无效。
3. **固定汇率下的政策效果**（8分）：财政扩张引发升值压力，央行被迫投放本币维持汇率，形成“财政+货币”同向放大，效果显著；而货币政策因维持汇率被迫反向冲销而完全失效。`,
    rubric: {
      theory: { desc: '准确陈述三元悖论与蒙代尔-弗莱明模型假设', score: 4 },
      mechanism: { desc: '完整推导固定与浮动汇率下利率、资本流动与汇率传导', score: 8 },
      practice: { desc: '清晰对比两种汇率制下财政与货币政策的截然相反效果', score: 6 },
      conclusion: { desc: '总结汇率制度选择与宏观政策自主性的权衡', score: 2 },
    },
  },
];

// ==================== 6. 100分期末模考组卷引擎 ====================
function sampleN<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

/**
 * 生成 100 分制《宏观经济学》期末模拟试卷：
 * 名词解释 5×3 (15) + 填空 10×1 (10) + 单选 10×1 (10) + 计算分析 2×10 (20) + 简答 4题 (6+6+6+7=25) + 论述 1×20 (20) = 100 分
 */
export function generateMockExamPaper(): ExamPaper {
  const terms = sampleN(terminologyQuestions, 5);
  const fillIns = sampleN(fillInQuestions, 10);
  const singleChoices = sampleN(singleChoiceQuestions, 10);
  const calculations = sampleN(calculationQuestions, 2);
  const shortsRaw = sampleN(shortAnswerQuestions, 4);
  const shortAnswers = shortsRaw.map((q, idx) => {
    const pts = idx === 3 ? 7 : 6;
    return { ...q, points: pts, totalPoints: pts };
  });
  const essay = sampleN(essayQuestions, 1)[0];

  return {
    id: `macro-exam-${Date.now()}`,
    createdAt: Date.now(),
    durationMinutes: 120,
    terms,
    fillIns,
    singleChoices,
    calculations,
    shortAnswers,
    essay,
    totalPoints: 100,
  };
}
