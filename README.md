# 《宏观经济学》备考控制台

![Version](https://img.shields.io/badge/version-2.4.0-blue)
![Updated](https://img.shields.io/badge/updated-2026--12--30-emerald)
![React](https://img.shields.io/badge/React-18.3-61dafb)
![Vite](https://img.shields.io/badge/Vite-6.4-646cff)
![KaTeX](https://img.shields.io/badge/KaTeX-0.19-329999)
![License](https://img.shields.io/badge/license-MIT-slate)

面向《宏观经济学》课程期末复习的实体纸张风格 Web 备考控制台、14 节离线矢量讲义与 100 分全真模拟考试应用，支持单数据源导出离线 Markdown 全书及单文件离线 HTML 讲义。

在线访问：https://coolzs77.github.io/macroeconomics-study-console/

## 五源资料融合与客观边界

本项目整合 5 份真实课程资料，所有题目严格标注来源分类（`西农真题` / `课堂课件` / `复习讲义` / `教材/蜂考`），不编造历年真题：

| 来源分类 | 原始资料 | 说明 |
| :--- | :--- | :--- |
| 课堂课件（第 1–6 章，共 540 页） | 40 份按周次纯图 PPTX（第 2–15 周） | MD5 精确去重（−79 页）+ dHash/MSE 动画帧合并（−35 帧），**第 1–6 章命名与顺序严格对齐姜雅莉老师授课 PPT**。 |
| 教材基准与缺口补齐（第 7–8 章） | 马工程《西方经济学（下册）第 2 版》 | 概念定义校对基准，并补齐老师 PPT 未覆盖的**第 7 章**（失业、通胀与经济周期）与**第 8 章**（经济增长与开放宏观）。 |
| 突击补齐 | 《宏观经济学【蜂考突击课】》（66 页） | 补充奥肯定律、菲利普斯曲线、索洛模型与开放宏观常见计算套路。 |
| 专题整理与配图 | 《宏观经济学重点知识点超全整理》DOCX | 提取概念辨析与 4 张核验示意图（已剔除含文字笔误的 `image19.jpeg`）。 |
| 复习总结与真题 | 《第一部分 复习总结》PDF（81 页） | 含西农历年原题名词解释、思维导图归纳、分章练习、2 套模拟卷（一/二）及 4 套本科期末真题（2016–17 A、2018–19 A、2020–21 A、2025–26 A）。 |

### 诚实边界与原资料勘误
- **2016–17 A 卷**：原扫描件计算题 #1 漏印利率 `r`，#2(3) 漏印 AS 方程，已在讲义中如实注明缺参并给出含参通解。
- **2025–26 A 卷**：原扫描件为部分还原版（名解 5 + 3 道完整计算 + 部分简答）。
- **已修正的原卷/原答案错漏**：模拟卷二计算 #2（漏减 `-0.04Y`，修正为 `Y* ≈ 1436.17, r* ≈ 8.40%`）、2020–21 A 卷名解「移动稳定器」→「自动稳定器」、2020–21 A 卷计算 #2 `M=9D/D=2` → `M=90, P=2`、DOCX P287 MPC 与乘数关系笔误及复习 PDF P35–37 AD 斜率表述方向错误。

## 系统架构与数据流

```mermaid
flowchart LR
    Src["5份真实课程资料<br/>540p PPTX + 马工程 + 蜂考<br/>+ DOCX + 81p复习PDF/真题"] --> Data["src/data/* 单一数据源<br/>55速记 / 14例题 / 44名解 / 36填空<br/>56单选 / 15计算 / 22简答 / 8论述"]
    Data --> Web["React 18 + Vite + KaTeX<br/>Scheme-1 + T2 + M2 + L4 控制台"]
    Data --> HB["scripts/build_handbook.ts<br/>14节三卷矢量讲义 + 单文件离线HTML"]
    Data --> MD["scripts/export_review_md.ts<br/>docs/宏观经济学_期末复习全书汇总.md"]
    Web --> Sync["localStorage + dweet.cc 同步<br/>(macro_v2: / MACRO: 同步码)"]
    HB --> Ink["纯矢量 SVG 覆层批注<br/>(仅存本机 macro_stylus_v1:)"]
```

## 实机界面演示

| 桌面端 · 讲义 Style 1（象牙暖纸 + 十色图例） | 桌面端 · 例题分离排版（双线分隔 + 柔绿公式卡） |
| :---: | :---: |
| ![桌面端讲义Style1](docs/images/desktop-handbook-ppt.png) | ![桌面端例题精讲](docs/images/desktop-handbook-examples.png) |

| 桌面端 · 讲义暗色模式（高对比十色高亮） | 桌面端 · 专题 A（预渲染 KaTeX 公式与传导链） |
| :---: | :---: |
| ![桌面端暗色模式](docs/images/desktop-handbook-style1-dark.png) | ![桌面端讲义专题A](docs/images/desktop-handbook-models.png) |

| 桌面端 · 控制台集成讲义（第 1 章与核验配图） | 移动端 `375×812` · 零横向溢出 |
| :---: | :---: |
| ![桌面端控制台讲义](docs/images/desktop-handbook.png) | ![移动端讲义Style1](docs/images/mobile-handbook-style1.png) |

## 核心功能（v2.1.1）

- **全书速记（55 条）**：覆盖全部 6 章课堂 PPT 知识点（含思想演变、存量流量/PPI、紧缩/膨胀缺口、MEC 贴现与托宾 q、IS-LM 政策乘数与两大极端、劳动市场均衡与三大市场一般均衡）及第 7–8 章考纲补齐；默认无遮挡阅读，二轮可开启 M2 试卷填空下划线遮罩。
- **典型例题（14 题）**：四级缩进层级解析，含 2025–26 A 卷比例税三部门计算与 2018–19 A 卷垂直 IS 无挤出陷阱题。
- **题型专项（181 题）**：T2 文件夹页签、单行 `28px` 工具栏、`单题 | 整卷` 视图、`考场` 防剧透模式、4 类真实来源筛选（`西农真题` / `课堂课件` / `复习讲义` / `教材/蜂考`）、错题 `错 N 次` 持久计数与 L4 零位移 `重做本题`。
- **三卷 14 节离线矢量讲义（Style 1）**：采用舒展纸感版式（`15.2px` 字号、`1.98` 行高、`44px 52px 58px` 桌面留白）、默认收起的十色语义高亮图例（5 底色 + 5 字色，浅/暗色双模式高对比）、第一部分正文精讲与第二部分章末例题/术语分离排版、三线对比表、克制边注与勘误注；嵌入 4 幅核验示意图，全部公式本地预渲染 KaTeX `0.19.1`（零外链 CDN、零 `<canvas>`），支持纯 SVG 手写批注与 7 套暖纸/字体主题联动。
- **100 分全真模拟考试**：含自定义退出确认弹窗，交卷自动记录模考历史。
- **跨设备同步**：基于 `dweet.cc` 与 `MACRO:` 同步码，纯 JS `sha256Hex` 校验，手写笔迹严格隔离在本地浏览器。

## 快速上手与自测

```powershell
# 安装依赖
npm install

# 本地开发预览
npm run dev

# 构建 14 节讲义 + 全本合集 + 单文件离线 HTML 副本
npx tsx scripts/build_handbook.ts

# 导出单文件离线 Markdown 复习全书
npx tsx scripts/export_review_md.ts

# 全套校验与生产构建
npx tsc --noEmit
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
node verify_suite.mjs
npm run build

# 部署至 GitHub Pages
npm run deploy
```

## 更新日志 (Changelog)

| 版本 | 日期 | 说明 |
| :--- | :--- | :--- |
| `v2.4.0` | 2026-12-30 | **讲义上线划词批注系统（2. 右侧眉批纸 + 柔彩 Mildliner 亮/暗双态 5 色）**：支持跨行内 KaTeX 公式等高划词、纯 SVG 图标暖纸工具条（荧光笔/实下划线/双下划线/波浪线/圆角细框/眉批/复制）、零位移标记（`text-decoration` / `box-shadow` / 零宽角标）、无边框单一纸面输入框（`Ctrl+↵` 保存 / `Esc` 取消）、宽屏右侧章节化眉批纸（`>=1020px`，无眉批时自动隐藏保持原居中排版；窄屏折叠为角标）、按章节分组抽屉与 Markdown 导出；控制台工具栏新增「划词」按钮并与手写批注层互斥共存，`localStorage` 按课程与章节隔离持久化，同步更新 `scripts/build_handbook.ts` 模板。 |
| `v2.3.0` | 2026-12-30 | **去重合并手账纸张为 9 套全局纸张质感，并打通顶部「正文字号」实时控制讲义字体大小**：将 `hobonichi-grid`（18px 暖灰微格）与 `warm-lined`（32px 暖棕横线）去重并入 `PAPER_THEMES`（`minimal`/`mildliner` 白纸归入 `default` 极简白纸），同步覆盖主控制台与 14 节/整本讲义（亮暗双色）；打通 `App.tsx → HandbookCanvas → handbook-themes.js` 字号联动（`14–24px` 映射 `12.2–22.2px`，独立页自动继承）。 |
| `v2.2.1` | 2026-12-30 | **彻底解绑讲义 5 套配色风格与顶部 7 套纸张质感 / 7 套阅读字体**：移除 `handbook-themes.css` 对 `--hb-bg` / `--hb-page` / `--hb-paper-pattern` / `--hb-font` / `font-family` 的覆盖，重新生成 14 节 + `index.html` + 单文件离线副本，让 7 纸张 × 7 字体 × 5 配色装饰自由组合；在 `verify_suite.mjs` 新增防耦合断言并通过 Chrome 实测。 |
| `v2.2.0` | 2026-12-30 | 全本讲义（14 节 + `index.html` + 单文件离线 HTML 副本）上线 **5 套可切换主题**（工具栏新增「主题」下拉按钮 + 独立新窗口悬浮钮，默认 `ほぼ日方格`）：完整还原 `hobonichi`（18px 暖米方格 + 砖红点缀 + 暖粉边注）与 `washi`（32px 横线纸 + 顶部条纹胶带 + 贴胶黄便利贴），升级 `minimal` 为严格红/绿/蓝三色学术风，并保留 `mildliner`（5色）与 `classic10`（10色 + 原版 7 纸张联动）；同步适配暗色模式、动态图例与打印洁白模式，保持两级紧贴细框公式与 375px 零溢出。 |
| `v2.1.1` | 2026-12-30 | 移除 14 节离线讲义、`index.html` 与单文件离线 HTML 中的绿底 `.formula-card` 样式（`#f2fbf5` / `#15803d`），改为与《计量经济学》一致的**两级公式排版（方案 1：紧贴细框）**：全册 107 个展示公式拆分为 **18 个 `.eq-key` 细框核心必背公式**（`16.8%`）与 **89 个 `.eq-plain` 素颜居中公式**（`83.2%`），在 `scripts/build_handbook.ts` 中通过 `KEY_MACRO_TEX_NORMALIZED` 与 `allowKeyFormula` 开关精确控制，同步更新 `verify_suite.mjs` 防回退门禁并刷新浅/暗色与移动端 `375×812` 实机截图。 |
| `v2.1.0` | 2026-12-29 | 14 节离线讲义、全本 `index.html` 与单文件离线 HTML 全面升级至 **Style 1（计量精粹·舒展纸感版 + 10 色语义高亮法则）**：移除全部旧式堆叠彩框，启用 `15.2px` / `1.98` 行高留白、可展开 2×5 十色图例、浅/暗双模式高对比高亮、章末正文与例题分离排版（第 2–8 章）及三线表统一规范；保留 KaTeX `0.19.1` CSS 与纯矢量 SVG 手写层，同步更新 `/course-study-console` 技能规范。 |
| `v2.0.0` | 2026-12-29 | 升级至 Scheme-1 扁平文具风、T2 页签、M2 遮罩、L4 统一卡片头、纯 SVG 矢量批注与 `dweet.cc` 同步；融合《重点知识点超全整理》DOCX（4 张核验配图）与 81 页《第一部分 复习总结》PDF（模拟卷一/二与 4 套西农本科真题），按姜雅莉老师课堂 PPT 顺序编排并**逐页补齐 540 页 PPT 全部剩余专题（`#49`–`#55`）**，合计 **250 条**题库 + 3 卷 14 节离线讲义 + 2.3 MB 单文件离线 HTML 副本。 |
| `v1.0.0` | 2026-12-24 | 完成 40 份课迹 PPTX 去重分章（540 页 → 6 章 PPTX/PDF）、8 章 176 条基础题库、100 分模考与离线 Markdown 导出。 |
