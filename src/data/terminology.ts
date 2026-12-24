import { TerminologyQuestion } from './types';

export const terminologyQuestions: TerminologyQuestion[] = [
  {
    id: 1,
    term: '国内生产总值 (GDP)',
    definition: '指经济社会（一国或一地区）在一定时期内运用生产要素所生产的全部**最终产品**（物品和劳务）的**市场价值**，遵循**国土原则**。',
    chapterId: 2,
    chapterTitle: '第二章 宏观经济总量及其衡量',
    source: '课件 p2_1-18'
  },
  {
    id: 2,
    term: '国民生产总值 (GNP)',
    definition: '指一国或地区的国民所拥有的全部生产要素在一定时期内所生产的全部最终产品与劳务的市场价值，遵循**国民原则**（\\(GNP = GDP + \\text{国外净要素收入}\\)）。',
    chapterId: 2,
    chapterTitle: '第二章 宏观经济总量及其衡量',
    source: '课件 p2_10-18'
  },
  {
    id: 3,
    term: 'GDP 平减指数',
    definition: '又称 GDP 折算指数，是指**名义 GDP 与实际 GDP 的比率**乘以 100，用于衡量一国国内生产的全部最终产品与劳务的一般物价水平变动。',
    chapterId: 2,
    chapterTitle: '第二章 宏观经济总量及其衡量',
    source: '课件 p2_59-72'
  },
  {
    id: 4,
    term: '消费者价格指数 (CPI)',
    definition: '衡量典型城市居民购买一篮子**固定消费品和劳务**的价格随时间变动的指数，采用拉氏指数编制，包含进口消费品。',
    chapterId: 2,
    chapterTitle: '第二章 宏观经济总量及其衡量',
    source: '课件 p2_73-82'
  },
  {
    id: 5,
    term: '自然失业率',
    definition: '指在没有货币因素干扰下，劳动市场与商品市场自发供求力量发挥作用时处于均衡状态的失业率，即**摩擦性失业率与结构性失业率之和**（周期性失业为零）。',
    chapterId: 2,
    chapterTitle: '第二章 宏观经济总量及其衡量',
    source: '课件 p2_83-95'
  },
  {
    id: 6,
    term: '边际消费倾向 (MPC)',
    definition: '指增加的消费支出与增加的可支配收入之比率（\\(MPC = \\frac{\\Delta C}{\\Delta Y_d}\\)），凯恩斯认为其取值在 0 与 1 之间且呈递减趋势。',
    chapterId: 3,
    chapterTitle: '第三章 简单国民收入决定理论',
    source: '课件 p3_15-28'
  },
  {
    id: 7,
    term: '棘轮效应',
    definition: '杜森贝里相对收入假说提出的概念，指消费者易于随收入提高增加消费，但不易随收入降低而减少消费，呈现“**由俭入奢易，由奢入俭难**”的不可逆特征。',
    chapterId: 3,
    chapterTitle: '第三章 简单国民收入决定理论',
    source: '课件 p3_30-35'
  },
  {
    id: 8,
    term: '投资乘数',
    definition: '指投资变动引起的均衡国民收入变动的倍数（两部门下 \\(k_I = \\frac{\\Delta Y}{\\Delta I} = \\frac{1}{1 - MPC}\\)），源于一轮支出引发的连锁消费扩张。',
    chapterId: 3,
    chapterTitle: '第三章 简单国民收入决定理论',
    source: '课件 p3_65-75'
  },
  {
    id: 9,
    term: '平衡预算乘数',
    definition: '指政府购买支出与定量税收以**相同数额**同时增加或减少时，国民收入变动量与政府支出变动量之比，定量税下恒等于 **1**（\\(k_B = k_G + k_T = 1\\)）。',
    chapterId: 3,
    chapterTitle: '第三章 简单国民收入决定理论',
    source: '课件 p3_76-83'
  },
  {
    id: 10,
    term: '资本边际效率 (MEC)',
    definition: '指正好使一项资本品在使用期内各预期收益的现值之和等于该资本品供给价格（重置成本）的**贴现率**，反映企业投资的预期利润率。',
    chapterId: 4,
    chapterTitle: '第四章 IS-LM模型',
    source: '课件 p4_10-25'
  },
  {
    id: 11,
    term: 'IS 曲线',
    definition: '描述**产品市场达到均衡**（计划投资等于计划储蓄，\\(I = S\\)）时，利率 \\(r\\) 与国民收入 \\(Y\\) 之间反向变动关系的点的轨迹。',
    chapterId: 4,
    chapterTitle: '第四章 IS-LM模型',
    source: '课件 p4_36-62'
  },
  {
    id: 12,
    term: '流动性偏好',
    definition: '凯恩斯提出的心理规律，指人们出于**交易动机、预防动机和投机动机**，宁愿持有流动性最高的货币而不愿持有生息资产的心理倾向。',
    chapterId: 4,
    chapterTitle: '第四章 IS-LM模型',
    source: '课件 p4_81-95'
  },
  {
    id: 13,
    term: '流动性陷阱（凯恩斯陷阱）',
    definition: '指当利率低至某一极限水平时，货币投机需求弹性趋于无穷大，央行无论增发多少货币都会被人们全部窖藏，导致利率无法继续下降、**货币政策完全失效**的状态。',
    chapterId: 4,
    chapterTitle: '第四章 IS-LM模型',
    source: '课件 p4_92-98'
  },
  {
    id: 14,
    term: 'LM 曲线',
    definition: '描述**货币市场达到均衡**（实际货币需求等于实际货币供给，\\(L = M/P\\)）时，利率 \\(r\\) 与国民收入 \\(Y\\) 之间同向变动关系的点的轨迹。',
    chapterId: 4,
    chapterTitle: '第四章 IS-LM模型',
    source: '课件 p4_99-118'
  },
  {
    id: 15,
    term: '自动稳定器（内在稳定器）',
    definition: '指经济系统本身存在的一种无需政府主动决策就能自动减缓经济波动的机制，主要包括**累进所得税、政府转移支付与农产品价格维持制度**。',
    chapterId: 5,
    chapterTitle: '第五章 宏观经济政策分析',
    source: '课件 p5_1-20'
  },
  {
    id: 16,
    term: '挤出效应',
    definition: '指政府扩张性财政支出增加引起国民收入与货币需求上升，进而推高市场利率，最终**挤占或减少私人投资**的现象。',
    chapterId: 5,
    chapterTitle: '第五章 宏观经济政策分析',
    source: '课件 p5_45-68'
  },
  {
    id: 17,
    term: '基础货币（高能货币）',
    definition: '指商业银行的准备金总额（法定加超额准备金）与非银行部门持有的通货（现金）之和（\\(H = C_u + R\\)），是银行体系创造存款货币的基础。',
    chapterId: 5,
    chapterTitle: '第五章 宏观经济政策分析',
    source: '课件 p5_23-38'
  },
  {
    id: 18,
    term: '公开市场业务',
    definition: '指中央银行在金融市场上公开买进或卖出政府债券，以直接调节基础货币与货币供给量的最常用、最灵活的货币政策工具。',
    chapterId: 5,
    chapterTitle: '第五章 宏观经济政策分析',
    source: '课件 p5_69-80'
  },
  {
    id: 19,
    term: '总需求曲线 (AD)',
    definition: '表示产品市场与货币市场同时达到均衡时，社会一般物价水平 \\(P\\) 与总产出（总需求量）\\(Y\\) 之间反向变动关系的曲线。',
    chapterId: 6,
    chapterTitle: '第六章 AD-AS模型',
    source: '课件 p6_1-36'
  },
  {
    id: 20,
    term: '滞胀',
    definition: '指**经济停滞（产出下降、高失业）**与**通货膨胀（物价持续上涨）**同时并存的宏观经济现象，通常由负向供给冲击（AS 曲线左移）引发。',
    chapterId: 6,
    chapterTitle: '第六章 AD-AS模型',
    source: '马工程第12章/蜂考'
  },
  {
    id: 21,
    term: '奥肯定律',
    definition: '描述实际失业率与实际 GDP 缺口之间经验关系的定律：实际失业率每高于自然失业率 **1 个百分点**，实际 GDP 约低于潜在 GDP **2 个百分点**。',
    chapterId: 7,
    chapterTitle: '第七章 失业、通货膨胀与菲利普斯曲线',
    source: '马工程第13章/蜂考'
  },
  {
    id: 22,
    term: '菲利普斯曲线',
    definition: '反映失业率与通货膨胀率之间关系的曲线。短期内因通胀预期固定，二者呈**反向替代关系**；长期中预期完全调整，曲线垂直于**自然失业率**。',
    chapterId: 7,
    chapterTitle: '第七章 失业、通货膨胀与菲利普斯曲线',
    source: '马工程第13章/蜂考'
  },
  {
    id: 23,
    term: '资本黄金律水平',
    definition: '索洛增长模型中使稳态**人均消费最大化**的人均资本存量水平，其满足条件为资本边际产出等于人口增长率与折旧率之和（\\(MPK = n + \\delta\\)）。',
    chapterId: 8,
    chapterTitle: '第八章 经济增长与开放宏观经济',
    source: '马工程第14章/蜂考'
  },
  {
    id: 24,
    term: '三元悖论（不可能三角）',
    definition: '指一国在宏观经济政策选择中，**固定汇率制度、资本自由流动与独立的货币政策**三者不可兼得，最多只能同时实现其中两项。',
    chapterId: 8,
    chapterTitle: '第八章 经济增长与开放宏观经济',
    source: '马工程第15章'
  }
];

export const terminologyList = terminologyQuestions;
export default terminologyQuestions;
