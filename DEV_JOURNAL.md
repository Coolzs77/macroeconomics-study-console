# 《宏观经济学》备考控制台 — 研发日志 (DEV_JOURNAL)

## 第 1 轮 [2026-12-24 14:25]：课迹纯图 PPTX 去重分章与宏观经济学复习控制台构建

### 1. 本轮需求与目标 (User Intent & Goal)
- 将 `E:\soft\Keji\资源库\宏观经济学` 下 40 个按周次命名且含重复副本的纯图片型 `.pptx` 课件去重并按章节合并为 `.pptx`/`.pdf`，归档原始文件。
- 结合马工程《西方经济学（下册）第2版》教材与《宏观经济学【蜂考突击课】》66 页原生文本 PDF，构建 `e:\workspace\macroeconomics-study-console` 复习控制台与单文件离线 Markdown 复习全书。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **Stage 0 课件清洗与分章**：提取 40 个 PPTX 嵌入图像，MD5 精确去重剔除 79 页副本帧，dHash（HD <= 8）+ MSE（<= 160）合并 35 页动画渐进帧，保留 540 页；使用 `rapidocr_onnxruntime` 完成全量 OCR，按实际授课进度切分为 6 章并输出 `.pptx`/`.pdf`，原始 40 个文件归档至 `原始按周次PPT/`。
- **Stage 1–2 四维题库与离线导出**：
  - [macroeconomicsData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/macroeconomicsData.ts)：8 章元数据与 40 道全书速记卡（含 KaTeX 公式）。
  - [homeworkData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/homeworkData.ts)：12 道核心计算与推导例题。
  - [terminology.ts](file:///e:/workspace/macroeconomics-study-console/src/data/terminology.ts) & [examData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/examData.ts)：24 名解、30 填空、38 单选、10 计算、16 简答、6 论述与 100 分期末模考引擎。
  - [export_review_md.ts](file:///e:/workspace/macroeconomics-study-console/scripts/export_review_md.ts)：导出 [宏观经济学_期末复习全书汇总.md](file:///e:/workspace/macroeconomics-study-console/docs/宏观经济学_期末复习全书汇总.md)（113 KB，2091 行）。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
1. **问题**：`export_review_md.ts` 首次运行报 `Cannot read properties of undefined (reading 'replace')`。
   - **RCA**：`examData.ts` 初稿对 `CalculationQuestion` / `ShortAnswerQuestion` 使用了 `stem` / `solution` 字段，而 `types.ts` 契约要求 `question` / `sampleAnswer` / `rubricPoints` / `totalPoints` 及 `ExamPaper`。
   - **解法**：将 `examData.ts` 严格对齐 `types.ts` 接口定义，重新导出即一次通过。
2. **问题**：`verifyPracticeUI.tsx` 报 3 处 `LeftSidebar` 断言失败（Ch1 仅 1 道单选无法测双色分段进度条）及 `vite build` 提示 `pptRefs.ts` 缺少 `stripTrailingPptTag`。
   - **RCA**：第 1 章单选数量不足 2 题，且新建 `pptRefs.ts` 漏导出 `stripTrailingPptTag`。
   - **解法**：为第 1 章补充 2 道导论单选题并在 `pptRefs.ts` 导出 `stripTrailingPptTag`，所有 56 项 UI SSR 测试与生产构建全部零报错通过。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    A["40份按周次纯图PPTX"] --> B["MD5精确去重<br/>(-79重复帧)"]
    B --> C["dHash + MSE 渐进帧合并<br/>(-35动画帧, 保留540页)"]
    C --> D["RapidOCR 全量识别"]
    D --> E["按授课章节切分<br/>6章 PPTX + 6章 PDF"]
    A --> F["原始按周次PPT/ 归档"]
```

**机制解析**：针对课迹导出的纯图片型 PPTX，先用图像内容 MD5 过滤同名 `(2)`/`(3)` 副本的字节一致页，再用连续帧 dHash 与 MSE 合并动画渐进帧，最后结合周次顺序与 OCR 章节标题完成 6 章无损合并，避免误删独立内容页。

```mermaid
sequenceDiagram
    participant Data as src/data/* (单一数据源)
    participant Export as export_review_md.ts
    participant UI as React + KaTeX 控制台
    participant QA as 自动化单测 + 浏览器双端验收
    Data->>Export: 读取 8 章 176 条目
    Export-->>QA: 输出离线全书 MD (零语法残留)
    Data->>UI: 渲染速记/作业/专项/100分模考
    UI->>QA: verifyData + verifyPracticeUI + 1440x900/375x812 实测
```

**机制解析**：Web 控制台与离线 Markdown 共享同一份 `src/data/*` 模块，任何题库修订都能同步反映在网页与离线文档中；通过数据断言、SSR 断言与真实浏览器双端视口校验构成闭环。

### 5. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\macroeconomics-study-console"
npx tsx scripts/export_review_md.ts
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
npm run build
```
- `export_review_md.ts`：PASS（113,232 bytes，2,091 lines）
- `verifyData.ts`：20 PASSED, 0 FAILED
- `verifyHomeworkHierarchy.ts`：6 PASSED, 0 FAILED
- `verifyPracticeUI.tsx`：56 PASSED, 0 FAILED
- `npm run build`：PASS（5.40s）
- 真机浏览器双端验收（`1440×900` & `375×812`）：KaTeX 公式、单选错题记忆、`ChapterSelect` 浮动菜单、`SyncModal` 居中及移动端无横向溢出均 PASS，控制台 0 报错。


---

## 第 2 轮 [2026-12-29 13:45]：v2.0.0 架构升级、五源资料去重融合与 14 节三卷离线讲义构建

### 1. 本轮需求与目标 (User Intent & Goal)
- 参考 `econometrics-study-console` 演进成果与最新 `course-study-console` / `course-vector-handbook` 规范，将宏观经济学控制台升级至 v2.0.0（Scheme-1 控件、T2 页签、M2 遮罩、L4 统一卡片头、纯 SVG 矢量批注、14 节离线讲义、`dweet.cc` 同步）。
- 整理、去重并融合用户新增的两份资料：`E:\Downloads\宏观经济学重点知识点超全整理.docx`（744 段落/表格块、82 张内嵌图片）与 `E:\Downloads\第一部分 复习总结.pdf`（81 页扫描版，109.2 MB，含西农本科模拟卷一/二与 4 套期末真题：2016–17 A、2018–19 A、2020–21 A、2025–26 A）。
- 将复习总结 PDF 打磨为结构化、去广告水印、经数值验算与勘误的精编讲义，并同步输出独立单文件离线 HTML 副本至 `E:\Downloads\文档类\第二学位\宏观经济学\宏观经济学_复习总结与精编讲义.html`。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **数据层扩充与四类真实来源口径**：
  - [types.ts](file:///e:/workspace/macroeconomics-study-console/src/data/types.ts) 与 [SourceSelect.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/common/SourceSelect.tsx)：重构为 4 类真实来源（`past_exam` 西农真题 / `course_ppt` 课堂课件 / `review_guide` 复习讲义 / `textbook` 教材/蜂考）。
  - 融合去重后题库总量达 **243 条**：`48` 速记（`161` 分）、`14` 例题（新增 2025–26 A 计算 #1 与 2018–19 A 计算 #1）、`44` 名词解释、`36` 填空、`56` 单选、`15` 计算、`22` 简答、`8` 论述。
- **三卷 14 节离线矢量讲义生成器**：
  - [handbookSections.ts](file:///e:/workspace/macroeconomics-study-console/src/data/handbookSections.ts)：扩展为 3 卷 14 节（导读 + 零基础 8 章 + 专题 A/B + 第三卷 `review-summary` / `review-drills` / `past-papers`）。
  - [build_handbook.ts](file:///e:/workspace/macroeconomics-study-console/scripts/build_handbook.ts)：
    - 通过 `resolveImg` 回调支持 `sections/*.html`（`../img/`）、`index.html`（`./img/`）与单文件离线 HTML（Base64 内联图片及 20 个 KaTeX `.woff2` 字体）；
    - 在 `ch1`、`ch3`、`ch6` 嵌入 4 张核验配图（`circular-flow.png`、`keynesian-cross.png`、`fiscal-ad-shift.jpg`、`lras-neutrality.jpg`）；
    - 新增第三卷 3 个完整 HTML 页面：`review-summary.html`（44 条全量名解 + 核心脉络 + 7 条原资料勘误表）、`review-drills.html`（分章单选/填空/简答/新增计算精练）、`past-papers.html`（模拟卷一/二 + 4 套西农真题全解）；
    - 审计脚本新增广告/水印拦截词（`诚邀学`、`扫码看答案`、`QQ3201177180`、`稀缺资源`）与 `<style>`/`<script>` 剥离校验。
- **离线 Markdown 导出与自动化校验同步**：
  - [export_review_md.ts](file:///e:/workspace/macroeconomics-study-console/scripts/export_review_md.ts)：更新五源口径说明，重导出 [宏观经济学_期末复习全书汇总.md](file:///e:/workspace/macroeconomics-study-console/docs/宏观经济学_期末复习全书汇总.md)（159,268 bytes，2,779 lines）。
  - [verifyData.ts](file:///e:/workspace/macroeconomics-study-console/tests/verifyData.ts)、[verifyHomeworkHierarchy.ts](file:///e:/workspace/macroeconomics-study-console/tests/verifyHomeworkHierarchy.ts)、[verifyPracticeUI.tsx](file:///e:/workspace/macroeconomics-study-console/tests/verifyPracticeUI.tsx)、[verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs)：同步校验 243 条题库、14 节讲义、4 张配图、`review-summary`/`past-papers`、`SourceSelect` 四类标签及零水印泄露。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
1. **问题**：`read_file` 直接读取 109.2 MB 的《第一部分 复习总结.pdf》失败。
   - **RCA**：工具对单文件设置了 100 MB 上限。
   - **解法**：使用 `pymupdf`（Anaconda Python）按 220 DPI 逐页渲染为 81 张 PNG，再交由 `rapidocr_onnxruntime` 完成全量识别（耗时 700.9s，生成 228 KB 文本）。
2. **问题**：模拟卷二计算题 #2（PDF P60）原参考答案与代数代入不一致。
   - **RCA**：原答案列式时漏掉了净出口方程 `NX = 100 - 0.04Y - 500r` 中的 `-0.04Y` 项，导致误得 `IS: Y = 2000 - 5000r`、`Y* = 1500, r* = 10%`。
   - **解法**：通过 Python 数值复核得出正确方程 `0.44Y = 800 - 2000r`、`LM: 0.5Y - 2000r = 550` 与均衡解 `Y* ≈ 1436.17, r* ≈ 8.40%`，在题库与讲义中同步勘误并保留原错因提示。
3. **问题**：2020–21 A 卷扫描件（`p078.png`）存在 `M=9D` / `D=2` 识别混淆，2025–26 A 卷（`p080.png`）`Y=100N-0.2N²` 易误读上标，DOCX `image19.jpeg` 文字标注把货币紧缩方向写为「LM 向外」。
   - **RCA**：低清晰度扫描字体变形与原资料制图笔误。
   - **解法**：人工查看高清渲染图逐项核对，确认 2020–21 A 为 `M=90, P=2` 并 Python 验算 `ΔG=15, ΔM=+37.5`；确认 2025–26 A 为 `0.2N²` 并验证 `AS: Y = 12500 - 500/P²` 在 `P = 0.5/1/2` 三点严格相等；剔除 `image19.jpeg` 不入讲义。
4. **问题**：`build_handbook.ts` 生成单文件离线 HTML 时触发 `[HANDBOOK AUDIT FAIL]: katex-error`。
   - **RCA**：单文件 HTML 内联了 `handbook-section.css`，CSS 中包含 `.katex-error` 样式选择器字符串，导致裸字符串匹配误报。
   - **解法**：在 `auditHtml` 中先剥离 `<style>` 与 `<script>` 块再执行 `katex-error`、未渲染公式分隔符、水印与重复 `id` 审计，重跑后全部 14 节 + `index.html` + 单文件离线 HTML 零告警通过。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart TD
    D1["DOCX 超全整理<br/>744块 / 82图"] -->|筛选核验配图| IMG["4张洁净示意图<br/>(剔除image19笔误图)"]
    P1["复习总结 PDF 81p<br/>(109.2 MB)"] -->|pymupdf 220 DPI| PNG["81张 PNG 页面"]
    PNG -->|RapidOCR + 去噪| OCR["228 KB 文本 + 人工看图校对"]
    OCR -->|Python 逐题验算| ERR["原卷勘误清单<br/>(Sim2 -0.04Y / 2020 M=90等)"]
    IMG --> HB["build_handbook.ts"]
    ERR --> HB
    HB --> OUT1["public/handbook/sections/*.html<br/>(14节离线矢量页)"]
    HB --> OUT2["public/handbook/index.html<br/>(全本合集)"]
    HB --> OUT3["Downloads 单文件离线 HTML<br/>(Base64 内联字体与图片, 2.1 MB)"]
```

**机制解析**：针对超大扫描版 PDF 与含错配图的 DOCX，建立「渲染切片 → OCR 识别 → 人工视觉复核 → Python 代数验算 → 勘误标注」清洗流水线，确保进入讲义与题库的每一张图与每一个数字都可验证、无广告残留。

```mermaid
flowchart LR
    U["用户浏览器<br/>(1440×900 / 375×812)"] --> App["React 主应用<br/>(Scheme-1 / T2 / M2 / L4)"]
    App --> Iframe["HandbookCanvas iframe<br/>(sections/*.html)"]
    App -->|postMessage<br/>HANDBOOK_THEME_SYNC| Iframe
    Iframe -->|postMessage<br/>HANDBOOK_NAV / READY| App
    Iframe --> SVG["纯矢量 SVG 覆层<br/>(macro_stylus_v1:handbook:id)"]
    App --> LS["localStorage<br/>(macro_study_state_v1)"]
    App --> Dweet["dweet.cc 同步<br/>(macro_v2: / MACRO:)"]
```

**机制解析**：讲义以独立静态 HTML 分章加载，避免大文档阻塞首屏；主应用与 `iframe` 通过显式 `HANDBOOK_*` 消息同步纸张/字体/暗色主题和锚点跳转，而手写笔迹通过归一化 `viewBox="0 0 1000 1000"` 的纯 SVG 覆层严格保存在本机，确保跨窗口尺寸缩放不偏移且零 `<canvas>` 内存限制。

```mermaid
sequenceDiagram
    participant Test as 自动化校验 (tsc/verify*/vite build)
    participant Prev as Vite Preview (4175)
    participant QA as Browser Subagent (桌面+移动)
    participant GH as GitHub Pages
    Test->>Prev: 26 + 8 + 82 + 52 项全通过，4.59s 打包
    Prev->>QA: 1440×900 验证 M2/T2/L4/14节/SVG持久化/SyncModal
    Prev->>QA: 375×812 验证零横向溢出与单行滚动页签
    QA-->>GH: 截图归档 docs/images/，部署并校验 HTTP 200
```

**机制解析**：将静态数据/Formula/SSR 审计、生产打包、双端真实浏览器交互实测与上线 HTTP 可达性检查串联成发布前闭环，防止出现「构建通过但真机偏移或图片加载失败」的问题。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 题型专项第 2 行工具栏严格控制在 `28px` 单行等高（实测 `topDiff = 0px`）。
- 单选答错与点击「重做本题」前后，题干相对卡片顶部距离保持 `72.67px`（位移 **0px**）。
- M2 填空遮罩点击揭晓前后，尺寸严格保持 `137.30×32.44px`（`dw = 0px, dh = 0px`）。
- 移动端 `375×812` 全模式零横向溢出，T2 页签 6 项单行横向滚动（`topDiff = 0px`）。
- 独立单文件离线 HTML 仅 **2,100,566 bytes**（含全部 20 个 KaTeX `.woff2` 与 4 张配图），脱离网络可直接打开。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\macroeconomics-study-console"
npx tsx scripts/build_handbook.ts
npx tsx scripts/export_review_md.ts
npx tsc --noEmit
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
node verify_suite.mjs
npm run build
```
- `build_handbook.ts`：PASS（14 节 + `index.html` + 单文件离线 HTML 2,100,566 bytes，0 audit issues）
- `export_review_md.ts`：PASS（159,268 bytes，2,779 lines）
- `tsc --noEmit`：PASS（exit 0）
- `verifyData.ts`：**26 passed, 0 failed**
- `verifyHomeworkHierarchy.ts`：**8 PASSED, 0 FAILED**
- `verifyPracticeUI.tsx`：**82 PASSED, 0 FAILED**
- `verify_suite.mjs`：**52 PASSED, 0 FAILED**
- `npm run build`：PASS（4.59s）
- 真实浏览器双端实测（`http://127.0.0.1:4175/macroeconomics-study-console/`）：桌面 `1440×900` 与移动 `375×812` 全项 PASS，控制台 0 报错；截图保存于 [docs/images/](file:///e:/workspace/macroeconomics-study-console/docs/images/)。


---

## 第 3 轮 [2026-12-29 14:04]：章节命名、顺序与讲义排版全面对齐马工程课本（第九章–第十六章）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户上传讲义目录截图，明确要求：**章节的命名和排版严格根据马工程《西方经济学（下册）第 2 版》课本来**，去掉原先按授课 PPT 顺延的 `第一章`–`第八章` 编号及括号内的 `（马工程第X章）` 附注，解决下拉菜单因标题过长与附注导致的截断省略。
- 在重构章节编号（`9..16`）与官方节标题的同时，保持全部题目 `id` 不变，确保用户本机 `localStorage`（`macro_study_state_v1`）与 `MACRO:` 同步码历史记录 100% 兼容。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **数据层迁移（题目 `id` 原样保留）**：
  - [macroeconomicsData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/macroeconomicsData.ts)、[homeworkData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/homeworkData.ts)、[terminology.ts](file:///e:/workspace/macroeconomics-study-console/src/data/terminology.ts)、[examData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/examData.ts)：通过一次性 TypeScript 迁移脚本按教材下篇顺序重排为 `chaptersMeta` `[9..16]`（第九章 11 题、第十章 7 题、第十一章 8 题、第十二章 6 题、第十三章 5 题、第十四章 2 题、第十五章 2 题、第十六章 7 题，合计仍为 48 速记 / 161 分），并按教材目录将原第 8 章拆分为第十四章（经济增长与经济发展）与第十五章（开放经济的宏观经济学），原第 1 章导论补充并入第九章 `9.0`，原第 5 章宏观政策顺位至第十六章；同步修正 `essayQuestions` `chapterRange` 与全部 `handbookAnchor`。
- **讲义注册表与 UI 组件适配**：
  - [handbookSections.ts](file:///e:/workspace/macroeconomics-study-console/src/data/handbookSections.ts)：第一卷更名为 `第一卷 马工程·宏观经济学（第9–16章）`，替换 `ch1..ch8` 为 `ch9..ch16`（徽标 `09`–`16`，去除冗余括号附注），并在 `resolveHandbookTarget` 中保留旧版 `ch1..ch8` 锚点映射兼容。
  - [HandbookCanvas.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/HandbookCanvas.tsx)：触发器放宽至 `max-w-[340px]`，下拉菜单改为 `w-[min(26rem,calc(100vw-4.25rem))]` 与 `leading-snug`，桌面端单行完整展示全部官方标题，移动端保留右侧安全留白。
  - [LeftSidebar.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/LeftSidebar.tsx)、[ChapterSelect.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/common/ChapterSelect.tsx)、[PracticeCanvas.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/PracticeCanvas.tsx)、[App.tsx](file:///e:/workspace/macroeconomics-study-console/src/App.tsx)：适配 `9..16` 图标映射、完整官方章节名、`matchesChapterItem` 精确数值/区间解析（避免 `1` 误匹配 `11`）以及旧缓存 `selectedChapterId` 合法性校验。
- **课本级「章 → 节 → 考点」讲义排版**：
  - [build_handbook.ts](file:///e:/workspace/macroeconomics-study-console/scripts/build_handbook.ts)：按官方 `sectionTitle` 分组渲染 `<h3 class="sec">` 节标题（如 `第一节 国内生产总值`、`第四节 本章评析` 等），配图同步迁移至 `ch9`（`图 9-1`）、`ch10`（`图 10-1`）、`ch12`（`图 12-1`、`图 12-2`），自动清理旧 `ch1.html..ch8.html` 并重生成 2,106,569 bytes 离线单文件副本。
  - [export_review_md.ts](file:///e:/workspace/macroeconomics-study-console/scripts/export_review_md.ts)：考纲范围更新为 `第九章–第十六章`，重新导出 [宏观经济学_期末复习全书汇总.md](file:///e:/workspace/macroeconomics-study-console/docs/宏观经济学_期末复习全书汇总.md)（162,524 bytes，2,779 lines）。
- **测试同步**：[verifyData.ts](file:///e:/workspace/macroeconomics-study-console/tests/verifyData.ts)、[verifyPracticeUI.tsx](file:///e:/workspace/macroeconomics-study-console/tests/verifyPracticeUI.tsx)、[verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs) 增加 `chaptersMeta` `[9..16]` 严格顺序、前缀与旧 `ch1..ch8.html` 清零断言。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
1. **问题**：迁移 `examData.ts` 后，`tsc --noEmit` 报 `Cannot find name 'sampleN'`。
   - **RCA**：一次性脚本用正则切片保留文件尾部时，起止点定在 `generateMockExamPaper` 注释处，遗漏了紧挨在其前方的 `sampleN` 洗牌辅助函数。
   - **解法**：从 `git show HEAD:src/data/examData.ts` 精确恢复 `sampleN` 函数后，所有测试与构建全部通过。
2. **问题**：真机移动端（`375×812`）实测发现讲义章节下拉框右侧超出屏幕 `20.33px`（选中对勾 `✓` 被裁切）。
   - **RCA**：移动端左侧折叠图标轨占 `44px` + 工具栏内边距 `8px`（下拉框左缘 `x = 52px`），原 `max-w-[calc(100vw-2rem)]`（`343px`）导致右缘达到 `395px`。
   - **解法**：调整为 `w-[min(26rem,calc(100vw-4.25rem))]` 并重新打包复测，实测右缘 `359.33px`（距屏幕右缘留白 `15.67px`），对勾与折行标题完整无裁切。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Old["旧版授课序 (1..8)<br/>ch1导论 / ch2衡量 / ch3收入<br/>ch4 IS-LM / ch5政策 / ch6 AD-AS<br/>ch7失业通胀 / ch8增长+开放"] -->|无损迁移<br/>保留全部题目 ID| New["马工程官方序 (9..16)<br/>ch9 基本指标(含9.0导论)<br/>ch10 产品市场 / ch11 IS-LM<br/>ch12 AD-AS / ch13 失业通胀周期<br/>ch14 经济增长 / ch15 开放宏观<br/>ch16 宏观经济政策"]
    New --> Legacy["resolveHandbookTarget<br/>兼容旧版 ch1..ch8 书签"]
```

**机制解析**：通过保留所有题目的原始 `id` 仅迁移 `chapterId`/`sectionId`/`handbookAnchor`，既让全站与马工程课本目录一一对应，又不破坏用户已有做题与错题进度缓存；旧版书签锚点在路由层做向后兼容映射。

```mermaid
flowchart TD
    Ch["h2.chapter: 第九章 宏观经济的基本指标及其衡量"] --> S0["h3.sec: 导论 宏观经济学的研究对象与方法（课堂补充）"]
    Ch --> S1["h3.sec: 第一节 国内生产总值 + 图 9-1 循环流量模型"]
    Ch --> S2["h3.sec: 第二节 价格水平及其衡量"]
    Ch --> S3["h3.sec: 第三节 失业及其衡量"]
    Ch --> S4["h3.sec: 第四节 本章评析"]
    Ch --> EX["h3.sec: 本章典型计算与推导例题"]
    Ch --> TM["h3.sec: 本章名词解释速览"]
```

**机制解析**：讲义正文从原先平铺速记卡片改为严格按教材「章 → 节 → 核心考点 → 本章典型例题 → 本章名词解释」分层排版，使每章阅读动线与马工程纸质教材保持一致。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 桌面端讲义下拉框（`402.67px` 宽）可单行完整展示全部 8 个官方章节标题，无多余括号附注与省略号截断。
- 移动端 `375×812` 下拉框精确收束于 `x=52.10px..359.33px`，右侧留白 `15.67px`，零裁切、零横向溢出。
- 精确解析 `essayQuestions.chapterRange` 区间字符串（如 `第11、16章`、`第12–13章`），修复双位数章号子串误匹配风险。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\macroeconomics-study-console"
npx tsx scripts/build_handbook.ts
npx tsx scripts/export_review_md.ts
npx tsc --noEmit
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
node verify_suite.mjs
npm run build
```
- `build_handbook.ts`：PASS（14 节 `intro`, `ch9..ch16`, `models`, `types`, `review-summary`, `review-drills`, `past-papers` + 单文件离线 HTML 2,106,569 bytes，0 audit issues）
- `export_review_md.ts`：PASS（162,524 bytes，2,779 lines）
- `tsc --noEmit`：PASS（exit 0）
- `verifyData.ts`：**29 passed, 0 failed**
- `verifyHomeworkHierarchy.ts`：**8 PASSED, 0 FAILED**
- `verifyPracticeUI.tsx`：**82 PASSED, 0 FAILED**
- `verify_suite.mjs`：**53 PASSED, 0 FAILED**
- `npm run build`：PASS（3.98s）
- 真实浏览器双端实测：桌面 `1440×900` 与移动 `375×812`（修复下拉框宽度复测后）全部 PASS，控制台 0 报错；最新截图存档于 [desktop-handbook-marx.png](file:///e:/workspace/macroeconomics-study-console/docs/images/desktop-handbook-marx.png)。


---

## 第 4 轮 [2026-12-29 14:25]：按课堂 PPT 授课进度回切章节顺序（保留分节排版与下拉框适配）

### 1. 本轮需求与目标 (User Intent & Goal)
- 核查姜雅莉老师 540 页去重 PPT 进度（第 2 周至第 15 周，讲完 AD-AS 长期均衡分析，未覆盖马工程第 13–15 章且提前讲授宏观经济政策）后，用户明确指示：**「还是按照 ppt 的章节来吧」**。
- 将全站章节编号与顺序无损回切为老师 PPT 主线（第 1–6 章）+ 真题考纲补齐（第 7–8 章），同时完整保留第 3 轮的宽下拉框（无括号附注、桌面单行无截断、移动端右侧安全留白）、讲义 `<h3 class="sec">` 分节排版、精确区间匹配器与缓存章号校验。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **数据层无损回切**：通过 `git checkout 08e996d` 恢复 [macroeconomicsData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/macroeconomicsData.ts)、[homeworkData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/homeworkData.ts)、[terminology.ts](file:///e:/workspace/macroeconomics-study-console/src/data/terminology.ts)、[examData.ts](file:///e:/workspace/macroeconomics-study-console/src/data/examData.ts) 为 PPT 章节 `[1..8]`，243 条题库与题目 `id`、`sampleN` 全部完好保留。
- **讲义注册表与 UI 组件**：
  - [handbookSections.ts](file:///e:/workspace/macroeconomics-study-console/src/data/handbookSections.ts)：第一卷更名为 `第一卷 课堂PPT主线与考纲补齐（第1–8章）`，目录标签保持简洁（去除 `（马工程第X章）` 附注，第 7–8 章注明 `（补齐）`），`resolveHandbookTarget` 兼容旧书签 `ch9..ch16` 自动映射回 `ch1..ch8`。
  - [LeftSidebar.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/LeftSidebar.tsx)、[App.tsx](file:///e:/workspace/macroeconomics-study-console/src/App.tsx)、[PracticeCanvas.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/PracticeCanvas.tsx)：恢复 `1..8` 图标映射与默认 `ch1`，保留第 3 轮的 `w-[min(26rem,calc(100vw-4.25rem))]` 下拉框、精确数值/区间匹配与缓存章号合法性校验。
- **讲义与测试同步**：
  - [build_handbook.ts](file:///e:/workspace/macroeconomics-study-console/scripts/build_handbook.ts)：保持 `<h3 class="sec">` 分节排版，在 `intro.html` 对照表中保留与马工程章号的映射，配图回到 `ch1`（`图 1-1`）、`ch3`（`图 3-1`）、`ch6`（`图 6-1`、`图 6-2`），清理旧 `ch9.html..ch16.html` 并重生成单文件离线副本（2,104,215 bytes）。
  - [export_review_md.ts](file:///e:/workspace/macroeconomics-study-console/scripts/export_review_md.ts)：重导出 [宏观经济学_期末复习全书汇总.md](file:///e:/workspace/macroeconomics-study-console/docs/宏观经济学_期末复习全书汇总.md)（159,273 bytes，2,779 lines）。
  - [verifyData.ts](file:///e:/workspace/macroeconomics-study-console/tests/verifyData.ts)、[verifyPracticeUI.tsx](file:///e:/workspace/macroeconomics-study-console/tests/verifyPracticeUI.tsx)、[verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs)：断言 `chaptersMeta` `[1..8]` 严格顺序与 `ch9..ch16.html` 清零。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- 本轮回切一次通过，无构建或测试报错。
- **注意**：曾访问第 3 轮版本的浏览器在 `localStorage` 中可能保留 `selectedChapterId` 为 `9..16` 或 `handbookAnchor` 为 `ch9..ch16`，已由 `App.tsx` 初始化校验（不在 `chaptersMeta` 内则重置为 `null`）与 `resolveHandbookTarget` 中的 `MARX_TO_PPT_CH_MAP` 自动兜底兼容。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    PPT["老师 PPT 主线 (540p)<br/>第1–6章 (第2–15周)"] --> Book["第一卷：第1–8章<br/>01导论 / 02衡量 / 03收入<br/>04 IS-LM / 05政策 / 06 AD-AS<br/>07失业周期(补齐) / 08增长开放(补齐)"]
    Sup["马工程 + 蜂考 + 西农真题<br/>补齐未讲授章节"] --> Book
    Book --> Intro["intro.html 对照表<br/>保留与马工程第9–16章映射"]
    OldAnchor["旧书签 ch9..ch16"] --> Map["MARX_TO_PPT_CH_MAP<br/>自动无感映射回 ch1..ch8"]
```

**机制解析**：正文和导航按老师课堂 PPT 顺序排布，方便边看课件边复习；马工程课本映射收拢到卷首导读表，不污染下拉菜单视觉空间，同时在锚点解析层兼容第 3 轮的 `ch9..ch16` 书签。

```mermaid
flowchart TD
    UI["HandbookCanvas 下拉框"] --> D["桌面 1440×900<br/>listbox 宽 416px · 单行无截断"]
    UI --> M["移动 375×812<br/>x=52.40, 宽 306.93, right=359.33<br/>右缘留白 15.67px · 对勾无裁切"]
```

**机制解析**：保留第 3 轮修复后的响应式弹出宽度公式，确保在桌面与小屏手机两种视口下都能完整、清晰地展示全部 14 个讲义条目。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 下拉框全站零冗余括号附注，第 7–8 章简洁标注 `（补齐）`，让复习范围边界一目了然。
- 讲义内文继续沿用 `<h3 class="sec">` 分节标题结构，保持比旧版平铺卡片更清晰的阅读层次。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\macroeconomics-study-console"
npx tsx scripts/build_handbook.ts
npx tsx scripts/export_review_md.ts
npx tsc --noEmit
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
node verify_suite.mjs
npm run build
```
- `build_handbook.ts`：PASS（14 节 + `index.html` + 单文件离线 HTML 2,104,215 bytes，0 audit issues）
- `export_review_md.ts`：PASS（159,273 bytes，2,779 lines）
- `tsc --noEmit`：PASS（exit 0）
- `verifyData.ts`：**29 passed, 0 failed**
- `verifyHomeworkHierarchy.ts`：**8 PASSED, 0 FAILED**
- `verifyPracticeUI.tsx`：**82 PASSED, 0 FAILED**
- `verify_suite.mjs`：**53 PASSED, 0 FAILED**
- `npm run build`：PASS（3.92s）
- 真实浏览器双端实测：桌面 `1440×900` 与移动 `375×812` 全项 PASS，`0` 控制台报错，`0` 失败请求；截图保存于 [desktop-handbook-ppt.png](file:///e:/workspace/macroeconomics-study-console/docs/images/desktop-handbook-ppt.png)。


---

## 第 5 轮 [2026-12-29 14:52]：逐页核对 540 页课堂 PPT 并补齐全部 7 处细节专题（#49–#55）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户询问讲义与老师 PPT 是否完全对应，确认存在 4 大块及若干小节细节未展开后指示：**「ppt 里面有的都加上」**。
- 对 540 页去重 PPTX OCR 索引逐页核对，把所有课堂 PPT 讲到但讲义正文未展开的专题完整补入 `src/data/macroeconomicsData.ts`（`#49`–`#55`）与专题 A 公式表，同步重生成讲义、离线单文件 HTML 与 Markdown 全书。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **新增 7 张课堂 PPT 速记卡（总计 55 条 / 184 分，保留原 `id: 1..48`）**：
  - `#49`（第 1 章 `1.2 第二节 宏观经济思想的形成与发展`）：古典/新古典三阶段、凯恩斯《通论》6 大突破与新古典综合派、70 年代滞胀后供给学派/货币主义/理性预期学派及三大改变（`p1_39-48`）。
  - `#50`（第 2 章 `2.2`）：存量与流量区别联系、价格指数编制五步法、我国 CPI 8 大类与 5 年轮换、批发物价指数 PPI、季节性/隐蔽性/自愿失业（`p2_3-4, 53-68, 89-90`）；同步将 `#10` 归入 `2.1`，`#9` 归入 `2.3 第三节 失业及其衡量`。
  - `#51`（第 3 章 `3.2`）：两/三/四部门注入-漏出恒等式表、紧缩缺口与膨胀缺口、乘数作用前提与削弱情形（`p3_5-12, 58-59, 70`）。
  - `#52`（第 4 章 `4.1`）：MEC 贴现公式、托宾 `q` 理论、投资曲线两极端（`d=0` / `d→∞`）、资产组合互补性 `(L-M/P)+(D_B-S_B)=0` 与债券价格公式（`p4_21-37, 83-90`）。
  - `#53`（第 5 章 `5.2`）：赤字财政与公债弥补、IS-LM 联立财政/货币政策乘数、货币政策四大局限（「马拉车」不对称性）、凯恩斯极端 vs 古典极端对比表（`p5_18-24, 68-69, 89-108`）。
  - `#54`（第 6 章 `6.2 第二节 劳动市场的均衡与古典/凯恩斯AS推导`）：古典劳动市场自动出清、凯恩斯货币幻觉与工资向下刚性、反 L 形 AS 推导（衔接 2025–26 A 卷计算 #2）、LAS 与古典 AS 区别（`p6_28-42, 55`）。
  - `#55`（第 6 章 `6.3 第三节 三大市场一般均衡与财货政策优劣比较`）：宏观价格定理与短期均衡相对性、5 个直接均衡变量 + 6 个间接变量、财货政策优劣与挤进效应及典型情景推论（`p6_56-69`）。
- **词库与公式表扩充**：
  - [keywords.ts](file:///e:/workspace/macroeconomics-study-console/src/data/keywords.ts)：补充 `理性预期学派`、`存量与流量`、`生产者价格指数`、`紧缩缺口`、`膨胀缺口`、`托宾q`、`财政政策乘数`、`货币政策乘数`、`挤进效应` 等高频词。
  - [build_handbook.ts](file:///e:/workspace/macroeconomics-study-console/scripts/build_handbook.ts)：专题 A 公式总表新增 `IS-LM 政策乘数` 与 `托宾 q 与债券价格` 两行。
  - [verifyData.ts](file:///e:/workspace/macroeconomics-study-console/tests/verifyData.ts)：更新速记总数断言为 `55`（`1..55` 连续）。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- 本轮数据补齐、KaTeX `throwOnError: true` 校验、14 节讲义与单文件 HTML 构建、全部单测与真机核查一次通过，无报错。
- 备注：`review-summary.html` 自动包含 `id >= 41` 的扩展速记卡片，随 `#49`–`#55` 加入后体积由 `96 KB` 增至 `201 KB`，内容与第 1–6 章保持单数据源同步。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    IDX["540页 PPT 全量标题索引"] --> DIFF["逐章差异核对"]
    DIFF --> C1["ch1: #49 思想演变"]
    DIFF --> C2["ch2: #50 存量流量/PPI/扩展失业"]
    DIFF --> C3["ch3: #51 注入漏出/两缺口/乘数条件"]
    DIFF --> C4["ch4: #52 MEC/托宾q/资产互补/债价"]
    DIFF --> C5["ch5: #53 赤字/政策乘数/两大极端"]
    DIFF --> C6["ch6: #54 劳动市场/AS + #55 一般均衡"]
```

**机制解析**：先对 6 章去重 PPT 生成逐页标题索引并提取遗漏页原文，再按每章对应的课堂节次增补结构化卡片（保留全部原有题号），实现从导论到三大市场一般均衡的 100% 课堂 PPT 覆盖。

```mermaid
flowchart TD
    Data["macroeconomicsData.ts<br/>55 速记 / 184 分"] --> Web["React 控制台<br/>全书速记 + 章节筛选"]
    Data --> HB["14 节离线矢量讲义<br/>(ch1..ch6 + models + review-summary)"]
    Data --> SA["单文件离线 HTML<br/>(2,325,336 bytes)"]
    Data --> MD["期末复习全书汇总.md<br/>(172,704 bytes, 2,929 lines)"]
```

**机制解析**：新增的 7 张 PPT 专题卡写入单一数据源后，网页速记卡、分章矢量讲义、独立离线 HTML 与离线 Markdown 汇总自动同步更新，避免多份文档内容脱节。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 第 6 章补齐 `劳动市场均衡与 AS 推导` 后，与第三卷 `2025–2026 A 卷计算题 2` 形成理论与真题闭环。
- 第 5 章清晰区分“IS-LM 货币政策乘数”与“银行货币创造乘数”，并给出凯恩斯极端 vs 古典极端对比三线表。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\macroeconomics-study-console"
npx tsx scripts/build_handbook.ts
npx tsx scripts/export_review_md.ts
npx tsc --noEmit
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
node verify_suite.mjs
npm run build
```
- `build_handbook.ts`：PASS（14 节 + `index.html` + 单文件离线 HTML 2,325,336 bytes，0 audit issues）
- `export_review_md.ts`：PASS（172,704 bytes，2,929 lines）
- `tsc --noEmit`：PASS（exit 0）
- `verifyData.ts`：**29 passed, 0 failed**
- `verifyHomeworkHierarchy.ts`：**8 PASSED, 0 FAILED**
- `verifyPracticeUI.tsx`：**82 PASSED, 0 FAILED**
- `verify_suite.mjs`：**53 PASSED, 0 FAILED**
- `npm run build`：PASS（4.01s）
- 真实浏览器核验（`1440×900`）：`ch1` `#49`、`ch5` `#53`（71 个 KaTeX / 0 报错）、`ch6` `#54` + `#55`（76 个 KaTeX / 0 报错）、`models`（49 个 KaTeX / 0 报错）均 PASS，控制台 0 报错。


## 第 6 轮 [2026-12-29 21:25]：讲义全面升级至 Style 1（计量精粹·舒展纸感版 + 10 色语义高亮法则）并同步更新技能规范

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户在确定采用《保险精算学》预览中的 **风格 1（计量精粹·舒展纸感版 + 10 色语义高亮法则）** 后提出两项要求：**「请你更新 `/course-study-console`，并让《宏观经济学》备考控制台也使用这个风格 1」**。
- 本轮目标：
  1. 将 Style 1 的字号行高、留白节奏、10 色语义高亮（浅色/暗色双模式）、反彩框堆叠、正文与章末例题分离、KaTeX 版本对齐等约束固化进 `/course-study-console` 技能文档；
  2. 将 `macroeconomics-study-console` 的全部 14 节分章讲义、`public/handbook/index.html` 与单文件离线 HTML 副本统一迁移至 Style 1，保持 KaTeX `0.19.1` 渲染、7 套暖纸/字体主题联动、纯矢量 SVG 手写批注层与既有锚点 ID 完全兼容；
  3. 补齐 Style 1 自动化断言、通过真机双视口（`1440×900` 与 `375×812`）无头 Chrome 校验、更新文档并部署至 GitHub Pages。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- **技能规范固化（`/course-study-console`）**：
  - 新建 [handbook-style1-spec.md](file:///C:/Users/86166/.gemini/config/skills/course-study-console/references/handbook-style1-spec.md)：明确 `15.2px` 字号、`1.98` 行高、840px 纸面壳、`5` 底色 + `5` 字色浅/暗色值表、高亮防污染规则（跳过 `.katex`/`<code>`/`<a>`/标题）、禁用旧式堆叠彩框清单、章末 `.examples-section` 分离规范、KaTeX `0.19.x`（`.katex-base`）与 `0.16.x`（`.base`）版本对齐警示及移动端 `375px` 溢出防护 CSS。
  - 更新 [SKILL.md](file:///C:/Users/86166/.gemini/config/skills/course-study-console/SKILL.md)、[full-pipeline-runbook.md](file:///C:/Users/86166/.gemini/config/skills/course-study-console/references/full-pipeline-runbook.md) 与 [data-schema-and-qa.md](file:///C:/Users/86166/.gemini/config/skills/course-study-console/references/data-schema-and-qa.md)，把 Style 1 纳入第 5 模式讲义标准与自动/浏览器 QA 清单。
- **样式表升级**：
  - 更新 [handbook-section.css](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-section.css)（`50,663` bytes）：**原样保留第 1 行 KaTeX `0.19.1` 压缩 CSS（22,738 字符，含 `.katex-base` 与本地 `./fonts/KaTeX_*.woff2`）**；第 2 行起替换为 Style 1 完整样式，包含 7 套 `--hb-*` 暖纸主题、7 套字体栈、暗色模式、10 色 `.hl-bg-*`/`.hl-fg-*` 双模式高对比色值、`.chapter-header`、`.hl-legend`（桌面 2×5 对称网格）、`.part-marker`、`.examples-section`、`.intuition-note`/`.errata-note`、`.formula-card`（`#f2fbf5` + `3.5px solid #15803d`）、`.ans-block`（`#f7f1ff` + `3.5px solid #7c3aed`）、三线表 `.spec-table` 与纯矢量 SVG 批注层 `.hb-stylus-svg`。
- **讲义构建脚本升级**：
  - 更新 [build_handbook.ts](file:///e:/workspace/macroeconomics-study-console/scripts/build_handbook.ts)（1,736 行）：
    - 新增 `MACRO_HL_RULES`（覆盖宏观经济学核心术语、模型、否定/勘误词、学派/效应、政策条件、移动方向、易混对比词，按长度降序匹配）与 `applyMacroHighlights()`（仅在转义后的纯文本段执行，跳过 HTML 标签与公式/代码占位符，并在单段内去重）；
    - 新增 `renderHlLegend()` 输出默认收起的 `<details class="hl-legend">` 图例；
    - 重构 `renderMarkdownBlock()`、`buildIntroSection()`、`buildModelsSection()`、`buildTypesSection()`、`buildReviewSummarySection()`、`buildReviewDrillsSection()`、`buildPastPapersSection()`、`buildSectionBody()` 及 `buildFullBookHtml()`：移除全部旧式 `.story-box` / `.example-box` / `.pitfall-box` / `.proof-box` / `.math-box` / `.volume-banner` / `.pill-pitfall`；第 1–8 章拆分为「第一部分 · 正文精讲」与章末「第二部分 · 本章例题与术语精讲」（第 1 章无例题与名词解释，按实际条件调整导语）；
    - 将 iframe `fontSize` 同步换算改为 `Math.max(13, Math.min(20, data.fontSize - 1.5)) + 'px'`，适配 `15.2px` 基准字号；
    - 强化 `auditHtml()`，新增零旧式彩框、`chapter-header`/`hl-legend` 存在性与语义高亮色种数检查。
- **QA 套件与版本更新**：
  - 更新 [verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs)，增加 KaTeX `0.19.1`（`.katex-base`）、Style 1 CSS 标记、全部 10 种高亮类实际使用及零旧式彩框断言（总计 55 项）。
  - 更新 [package.json](file:///e:/workspace/macroeconomics-study-console/package.json) 版本号 `2.0.0` → `2.1.0`，同步更新 [README.md](file:///e:/workspace/macroeconomics-study-console/README.md) 徽标、实机截图与更新日志。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题 1：`verify_suite.mjs` 首次运行报 `ch1.html: missing examples-section`**
  - **RCA**：第 1 章《宏观经济学导论》在题库中无对应作业例题与名词解释条目，因此未渲染空的第二部分；此外导语文案仍固定提到“第二部分拆解例题”。
  - **解法**：在 `verify_suite.mjs` 中仅对包含例题/术语的 `ch2`–`ch8` 强制断言 `examples-section`，同时在 `build_handbook.ts` 将 `ch1` 导语改为导论专属说明。
- **问题 2：视觉走查发现展开后的 `.hl-legend-grid` 在桌面端呈 `3+3+3+1` 孤行**
  - **RCA**：`repeat(auto-fill, minmax(175px, 1fr))` 在 `736px` 内宽下自动排成 3 列，10 个图例项最后一项单独成行。
  - **解法**：改为 `grid-template-columns: repeat(2, minmax(0, 1fr))`，形成整齐的 `2 × 5` 双列对称布局，无孤行且文字不挤压换行。
- **问题 3：`npx tsx tests/verifyPracticeUI.tsx` 在 Windows 后台组合命令中静默卡住超过 30 秒**
  - **RCA**：通过 `npx` 重复拉起进程与前序命令叠加耗时较长。
  - **解法**：改用本地可执行文件 `.\node_modules\.bin\tsx.cmd tests\verifyPracticeUI.tsx` 直接执行，1 秒内正常退出并输出 `82 PASSED, 0 FAILED`。
- **问题 4：Windows 无头 Chrome 最小窗口宽度限制导致 `window-size=375,812` 实际 `innerW=512`**
  - **RCA**：桌面版 Chrome 对普通窗口最小宽度有下限限制，不足以验证真实 `375px` 手机视口。
  - **解法**：在 Selenium 脚本中通过 CDP `Emulation.setDeviceMetricsOverride({ width: 375, height: 812, deviceScaleFactor: 2, mobile: true })` 模拟真实手机视口，实测 `ch2.html`、`models.html`、`past-papers.html` 均为 `scrollW: 375 === innerW: 375`。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Raw["原始文本 / Markdown"] --> Tok["1. 占位提取<br/>$$...$$ / \\(...\\) / code"]
    Tok --> Esc["2. HTML 转义<br/>+ bold / italic"]
    Esc --> HL["3. applyMacroHighlights()<br/>最长词优先 + 单段去重<br/>跳过标签与占位符"]
    HL --> Restore["4. 还原 KaTeX 0.19.1 与代码"]
    Restore --> Out["Style 1 HTML<br/>(零公式破坏 / 十色语义清晰)"]
```

**机制解析**：十色高亮必须在公式与代码被抽离为占位符、且 Markdown 加粗/斜体转换完成之后再运行，否则会把 LaTeX 类名或代码片段里的中文误包进 `<span>`。同时通过 `Set` 做单段去重并按词条长度降序匹配，避免长词被短词截断或同一段落重复涂色。

```mermaid
flowchart TD
    Skill["course-study-console 技能<br/>handbook-style1-spec.md"] --> CSS["handbook-section.css<br/>第1行 KaTeX 0.19.1<br/>第2行+ Style 1 + 10色 + 7纸"]
    CSS --> Sections["14 节分章 HTML<br/>ch2–ch8 正文/例题双区分离"]
    CSS --> Full["public/handbook/index.html<br/>(1,361,854 bytes)"]
    CSS --> Offline["单文件离线 HTML<br/>(2,346,550 bytes)"]
    Sections --> Verify["verify_suite (55/55)<br/>+ Chrome 1440×900 & 375×812"]
```

**机制解析**：CSS 的第 1 行严格固定为与 `package.json` 匹配的 KaTeX `0.19.1` 样式（`.katex-base`），Style 1 的留白、十色高亮与 SVG 批注全部接在其后，同时服务分章 iframe、全本合集和内联字体的单文件离线 HTML 三种交付形态。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 桌面端正文行高比达 **`1.98`**（`15.2px` / `30.096px`），外壳内边距 `44px 52px 58px`；手机端 `375×812` 下字号 `14.5px`、行高比 `1.90`、零横向溢出。
- 10 类高亮（5 底色 + 5 字色）在全部 14 节讲义中全部实际命中；`review-drills.html` 经 `420 → 1440` 缩放后底部留白 `107px`（`< 120px`）。
- 暗色模式下 `.hl-bg-*` 转为半透明高饱和底色，`.hl-fg-*` 提升亮度，避免浅色底刺眼或字色对比度不足。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location "e:\workspace\macroeconomics-study-console"
.\node_modules\.bin\tsx.cmd scripts\build_handbook.ts
npx tsc --noEmit
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
.\node_modules\.bin\tsx.cmd tests\verifyPracticeUI.tsx
node verify_suite.mjs
npm run build
```
- `build_handbook.ts`：PASS（14 节 + `index.html` 1,361,854 bytes + 单文件离线 HTML 2,346,550 bytes，0 audit issues）
- `tsc --noEmit`：PASS（exit 0）
- `verifyData.ts`：**29 passed, 0 failed**
- `verifyHomeworkHierarchy.ts`：**8 PASSED, 0 FAILED**
- `verifyPracticeUI.tsx`：**82 PASSED, 0 FAILED**
- `verify_suite.mjs`：**55 PASSED, 0 FAILED**（含 10 种高亮类全命中、KaTeX `0.19.1` 保留、零旧式彩框）
- `npm run build`：PASS（4.41s）
- 真实无头 Chrome 双视口 E2E（Selenium + CDP `375×812`）：桌面 `ch1`/`ch2`/`ch4`/`ch6`/`models`/`review-summary`/`review-drills`/`past-papers` 全部 `katexErr=0`、`canvases=0`、`legacy=0`、`images=100% loaded`、`tailGap=107px`、SVG 批注持久化 `stored_len=89 / paths_after_reload=1`；手机真实 `375×812` 下 `ch2`/`models`/`past-papers` 均为 `scrollW=375 === innerW=375`；两端控制台 SEVERE 报错均为 `[]`。


---

## 第 7 轮 [2026-12-30 12:48]：14 节离线讲义公式升级为两级紧贴细框排版（方案 1，v2.1.1）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户要求将《宏观经济学》讲义与《保险精算学》一并切换为与《计量经济学》相同的**方案 1（紧贴细框两级公式排版）**。
- 目标：在源码生成器 `scripts/build_handbook.ts` 与共享样式 `handbook-section.css` 中彻底移除绿底 `.formula-card`，将核心必背公式标记为 `.eq-key`（紧贴 `1px solid` 细框、透明底），其余推导、数值代入与历年真题过程算式全部设为 `.eq-plain`（素颜居中），并重新生成 14 节分章、合订本 `index.html` 及单文件离线副本。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 更新 [handbook-section.css](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-section.css)：保留第 1 行 KaTeX `0.19.1` 压缩样式不变；新增 `--hb-key-line`（浅色 `#475569` / 暗色 `#64748b`）；删除 `.formula-card` 的 `#f2fbf5` / `#15803d` / `rgba(21, 128, 61, 0.14)` / `#4ade80` 规则，改为 `.hl-eq-box-chip`、`.eq-plain` 与 `.eq-key`（移动端 `<=720px` 设 `width: 100%; padding: 10px 12px;`）；同步更新打印媒体查询。
- 更新 [build_handbook.ts](file:///e:/workspace/macroeconomics-study-console/scripts/build_handbook.ts)：
  - 新增 `KEY_MACRO_TEX_NORMALIZED`（17 条 `src/data/macroeconomicsData.ts` 核心理论公式的去空白规范化集合）、`isKeyMacroFormula()` 与 `wrapDisplayFormula()`；
  - 为 `renderInline()`、`renderMarkdownBlock()` 新增 `allowKeyFormula` 开关（仅在 `ch1–ch8` 第一部分 `rec-topic` 中开启），为 `renderDisplayMath()` 新增 `isKey` 参数（仅在 `review-summary` 的国民收入五指标换算链传 `true`）；
  - 更新 `renderHlLegend()` 将“柔绿底 核心公式结论”改为“细框公式 核心必背公式（其余公式素颜居中）”；在 `auditHtml()` 中把 `formula-card` 加入禁用类列表。
- 更新 [verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs)：断言 `handbook-section.css`、14 个分章及 `index.html` 零 `#f2fbf5` / `#15803d` / `rgba(21, 128, 61` / `class="formula-card"`，并精确校验 `18 eq-key / 89 eq-plain`。
- 更新版本 [package.json](file:///e:/workspace/macroeconomics-study-console/package.json)（`2.1.0` → `2.1.1`）与 [README.md](file:///e:/workspace/macroeconomics-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：首次重编 `build_handbook.ts` 后仅命中 `4` 个 `.eq-key`（预期 `18` 个）；补齐列表项与段落透传后命中 `17` 个，仅 `ch2.html` 的支出法 GDP 公式仍为 `.eq-plain`。
- **根本原因 (RCA)**：`renderMarkdownBlock()` 中只有独立行 `$$...$$` 分支透传了 `allowKeyFormula`，而列表项（`<li>`）、有序列表、普通段落（`<p>`）以及 `rec-source-lead`（`/^-\s*根据/`）调用 `renderInline(text, true)` 时遗漏了第 3 个参数 `allowKeyFormula`。
- **具体解法**：将 `allowKeyFormula` 透传至 `renderMarkdownBlock()` 内全部 4 处正文 `renderInline()` 调用（`rec-source-lead`、无序列表、有序列表、段落），重新构建后精确命中 `18 eq-key + 89 eq-plain`（`ch2: 3`, `ch3: 4`, `ch4: 2`, `ch5: 2`, `ch6: 1`, `ch7: 2`, `ch8: 3`, `review-summary: 1`）。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Data["macroeconomicsData.ts<br/>核心公式 & 推导"] --> Gate{"allowKeyFormula<br/>&& isKeyMacroFormula?"}
    Gate -->|是 (17 处)| Key["div.eq-key (紧贴 1px 细框)"]
    Gate -->|否 (89 处)| Plain["div.eq-plain (素颜居中)"]
    RS["review-summary<br/>五指标换算链 (isKey=true)"] --> Key
    Total["全册 107 公式"] --- Stats["18 .eq-key (16.8%)<br/>89 .eq-plain (83.2%)"]
```

**机制解析**：通过显式白名单与区域开关双层控制，确保只有第一章至第八章正文精讲与总表中的核心理论式进入细框，真题计算（`past-papers` 31 式）、习题演练（`review-drills` 6 式）与例题过程保持素颜干净。

```mermaid
sequenceDiagram
    participant T as build_handbook.ts
    participant S as public/handbook/sections/*.html
    participant I as public/handbook/index.html
    participant O as 单文件离线副本
    participant Q as verify_suite.mjs
    T->>S: 生成 14 节独立 HTML (eq-key/eq-plain)
    T->>I: 生成全本合订 HTML (18/89)
    T->>O: 内联 CSS + Base64 字体生成离线 HTML
    Q-->>S: 校验 0 formula-card & 18/89 分布
    Q-->>I: 校验 0 绿底残留 & 10 色高亮全命中
```

**机制解析**：修改集中在源码构建脚本与共享 CSS，一次重编同步更新分章 iframe、全本合订本和单文件离线 HTML 副本三套交付产物，并由 `verify_suite.mjs` 固化防回退门禁。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `past-papers.html`（31 个计算式）与 `types.html`（7 个演算式）全部回归素颜排版，避免整页被绿底色块切碎。
- 刷新 [desktop-handbook-ppt.png](file:///e:/workspace/macroeconomics-study-console/docs/images/desktop-handbook-ppt.png)、[desktop-handbook-style1-dark.png](file:///e:/workspace/macroeconomics-study-console/docs/images/desktop-handbook-style1-dark.png) 与 [mobile-handbook-style1.png](file:///e:/workspace/macroeconomics-study-console/docs/images/mobile-handbook-style1.png)；真实 `375×812` 手机端长公式在框内独立横滑，整页零溢出。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
```powershell
Set-Location 'e:\workspace\macroeconomics-study-console'
.\node_modules\.bin\tsx.cmd scripts/build_handbook.ts
npx tsc --noEmit
.\node_modules\.bin\tsx.cmd tests/verifyData.ts
.\node_modules\.bin\tsx.cmd tests/verifyHomeworkHierarchy.ts
.\node_modules\.bin\tsx.cmd tests/verifyPracticeUI.tsx
.\node_modules\.bin\tsx.cmd verify_suite.mjs
npm run build
```
- `build_handbook.ts`：PASS，14 节 + `index.html`（1,361,894 bytes）+ 单文件离线副本（2,347,230 bytes），`18 eq-key + 89 eq-plain`，`0 audit issues`。
- `tsc --noEmit` PASS；`verifyData`: `29 passed, 0 failed`；`verifyHomeworkHierarchy`: `8 PASSED, 0 FAILED`；`verifyPracticeUI`: `82 PASSED, 0 FAILED`；`verify_suite.mjs`: `56 PASSED, 0 FAILED`；`vite build` `17.36s`。
- 无头 Chrome 双端 QA：桌面 `ch2`（`3/12`）、`ch3`（`4/11`）、`ch4`（`2/4`）、`ch5`（`2/6`）、`ch8`（`3/2`）、`past-papers`（`0/31`）、`index.html`（`18/89`）全部 `greenCards=0`、`katexErr=0`、`plainBad=0`、`keyBad=0`；暗色 `ch2` 边框色实测 `1px solid rgb(100, 116, 139)`；SVG 批注刷新持久化 `paths_after_reload=1`；真 CDP `375×812` 移动端 `ch2`/`ch3`/`past-papers` 均为 `scrollW=375 === innerW=375`（仅忽略无害的 `favicon.ico` 404）。


## 第 8 轮 [2026-12-30 13:45]：14 节离线讲义上线 5 套可切换主题与工具栏「主题」下拉按钮（v2.2.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 将经离线预览确认的 5 套讲义主题（默认 `hobonichi` ほぼ日方格图二原版、`washi` 暖和纸胶带图一原版、`minimal` 红绿蓝三色学术极简、`mildliner` 5 色斑马划线、`classic10` 原版十色）与工具栏「主题」下拉按钮同步上线至《宏观经济学》备考控制台（14 节分章 + 全本 `index.html` + 单文件离线 HTML 副本）。
- 保留 `v2.1.1` 的两级紧贴细框公式（`18 eq-key + 89 eq-plain`、零绿底卡片）、4 张核验配图、纯矢量 `<svg>` 批注层与零水印红线。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 新增 [src/data/handbookThemes.ts](file:///e:/workspace/macroeconomics-study-console/src/data/handbookThemes.ts)、[public/handbook/handbook-themes.css](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-themes.css) 与 [public/handbook/handbook-themes.js](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-themes.js)。
- 修改 [scripts/build_handbook.ts](file:///e:/workspace/macroeconomics-study-console/scripts/build_handbook.ts)：
  - `buildSectionHtml` 与 `buildFullBookHtml` 根节点增加 `data-hb-theme="hobonichi"`，引入 `handbook-themes.css` 与 `handbook-themes.js`；
  - 构建 `E:\Downloads\文档类\第二学位\宏观经济学\宏观经济学_复习总结与精编讲义.html` 单文件离线副本时，自动将 `handbook-themes.css` 与 `handbook-themes.js` 内联嵌入，保证单文件离线双击打开也可自由切换 5 套主题。
- 重新执行 `npx tsx scripts/build_handbook.ts`，14 节分章 + `index.html` + 2.39 MB 离线单文件副本均通过 `auditHtml`（`0 audit issues`）。
- 修改 [src/components/HandbookCanvas.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/HandbookCanvas.tsx)：右侧工具栏新增「主题 · 方格」下拉按钮（持久化键 `study_handbook_theme_v1`），同步发送 `HANDBOOK_THEME_SYNC`。
- 更新 [tests/verifyPracticeUI.tsx](file:///e:/workspace/macroeconomics-study-console/tests/verifyPracticeUI.tsx)、[verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs)、[package.json](file:///e:/workspace/macroeconomics-study-console/package.json)（`2.1.1` → `2.2.0`）与 [README.md](file:///e:/workspace/macroeconomics-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象（单文件离线副本需保持零外部文件依赖）**：若 `buildFullBookHtml` 对离线副本仍输出外链 `<link href="./handbook-themes.css">` 与 `<script src="./handbook-themes.js">`，用户直接双击 `Downloads` 目录下的 HTML 时将丢失主题样式与切换按钮。
  - **根本原因 (RCA)**：离线副本与站点 `public/handbook/` 不在同一目录。
  - **具体解法**：在 `buildInlinedCssWithFonts()` 中追加读取 `handbook-themes.css`，并在 `buildFullBookHtml()` 增加 `inlineThemeJs` 参数将 `handbook-themes.js` 内联至 `</body>` 前，生成 2,393,504 字节完全自包含 HTML。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart TD
    SRC["scripts/build_handbook.ts"] --> SEC["14 节 sections/*.html (外链 themes CSS/JS)"]
    SRC --> IDX["public/handbook/index.html (外链 themes CSS/JS)"]
    SRC --> ONE["Downloads 单文件离线副本 (内联 themes CSS/JS + Base64 字体/图)"]
    SEC --> HC["HandbookCanvas.tsx 「主题」下拉按钮"]
    IDX --> HC
    ONE --> FAB["独立悬浮切换钮 (.hb-theme-fab)"]
```

**图 1 解析**：
- **双轨构建**：站点版使用外链共享 `handbook-themes.css` / `handbook-themes.js` 保持分章轻量；单文件离线副本自动内联两文件，在任意设备断网双击即可使用 5 套主题与悬浮切换器。
- **审计闭环**：全部产物均通过 `auditHtml` 与 `verify_suite.mjs`，确保 `18 eq-key + 89 eq-plain`、零水印、零 CDN、100% 离线字体。

```mermaid
flowchart LR
    DEF["默认 hobonichi (18px 暖米方格)"] --> PICK["点击工具栏「主题」/ 悬浮钮"]
    PICK --> W["washi (32px 横线 + 条纹胶带 + 黄便利贴)"]
    PICK --> M["minimal (白纸 + 红/绿/蓝三色)"]
    PICK --> L["mildliner (5 色半高底涂)"]
    PICK --> C["classic10 (原版 10 色 + 7 纸张联动)"]
```

**图 2 解析**：
- **主题覆盖**：在 `ch1.html` 的 `资料范围` 卡片上，`hobonichi` 显示砖红暖粉左线卡片，`washi` 显示左上角贴胶淡黄便利贴，`minimal` 去掉所有荧光底块并严格以红/绿/蓝三色呈现语义重点。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 工具栏移动端收折与三门课统一：375×812 视口下外层 `375/375`、讲义 `iframe` 内部 `331/331`，零横向溢出。
- 4 张核验配图（如循环流量图 `circular-flow.png`）在 `hobonichi` / `washi` / `minimal` 浅色与暗色下边框、留白与圆角协调一致。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 命令与真实输出：
  ```powershell
  Set-Location e:\workspace\macroeconomics-study-console
  npx tsx scripts/build_handbook.ts        # [HANDBOOK PASS] Built 14 sections + full-book index.html with 0 audit issues.
  npx tsc --noEmit                         # 退出码 0
  npx tsx tests/verifyData.ts              # Summary: 29 passed, 0 failed.
  npx tsx tests/verifyHomeworkHierarchy.ts # Summary: 8 PASSED, 0 FAILED
  npx tsx tests/verifyPracticeUI.tsx       # PRACTICE UI AUDIT: 84 PASSED, 0 FAILED
  node verify_suite.mjs                    # QA Suite Finished: 60 PASSED, 0 FAILED
  npm run build                            # built in 3.91s
  ```
- 无头 Chrome E2E（`verify_all3_themes.py`）：default `hobonichi` ✅、`washi` (`localStorage: washi`) ✅、`minimal` ✅、full-book `minimal` 继承 ✅、full-book dark `hobonichi` ✅、standalone FAB visible `True`、`SEVERE logs: []`、mobile `outer=[375, 375]` / `iframe=[331, 331]`。


## 第 9 轮 [2026-12-30 13:58]：解绑讲义 5 套配色风格与顶部 7 纸张 / 7 字体（v2.2.1）

### 1. 本轮需求与目标 (User Intent & Goal)
- 将《宏观经济学》14 节离线讲义、`index.html` 与单文件离线 HTML 副本中的 **5 套配色/装饰风格（`data-hb-theme`）** 与顶部 **7 套纸张质感（`data-paper`）**、**7 套阅读字体（`data-font`）** 彻底解绑，支持任意正交组合。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 更新 [public/handbook/handbook-themes.css](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-themes.css)（删除全部 `--hb-bg` / `--hb-page` / `--hb-paper-pattern` / `--hb-paper-size` / `font-family` 覆盖）、[src/data/handbookThemes.ts](file:///e:/workspace/macroeconomics-study-console/src/data/handbookThemes.ts)、[public/handbook/handbook-themes.js](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-themes.js) 与 [src/components/HandbookCanvas.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/HandbookCanvas.tsx)。
- 重新运行 `npx tsx scripts/build_handbook.ts`，刷新单文件离线副本（`2,387,655` bytes，`0 audit issues`）。
- 在 [verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs) 新增防耦合正则门禁，同步更新 [tests/verifyPracticeUI.tsx](file:///e:/workspace/macroeconomics-study-console/tests/verifyPracticeUI.tsx)、[package.json](file:///e:/workspace/macroeconomics-study-console/package.json)（`2.2.0` → `2.2.1`）与 [README.md](file:///e:/workspace/macroeconomics-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **根本原因 (RCA)**：`v2.2.0` 中 `handbook-themes.css` 覆写了纸张底色/纹路与标题字体，导致顶部 7 纸张切换在讲义内无效。
- **解法**：删除全部纸张与字体覆盖，仅保留配色/装饰/语义高亮，并重新内联生成 `Downloads` 单文件离线副本。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    P["顶部 data-paper (7种纸张)"] --> SHELL[".sec-shell / .doc-shell"]
    F["顶部 data-font (7种字体)"] --> SHELL
    H["工具栏 data-hb-theme (5种风格)"] --> SHELL
```

**图 1 解析**：
- 顶部纸张、字体与工具栏配色风格彼此独立，且单文件离线副本内联了同一套解绑后的 CSS/JS。

```mermaid
sequenceDiagram
    participant U as 用户
    participant TB as 顶部外观菜单
    participant IF as ch1.html / index.html
    U->>TB: 切「古典羊皮纸」+「标准正楷」
    TB->>IF: data-paper="parchment" + data-font="kai" + data-hb-theme="minimal"
    IF-->>U: #f2e5c6 羊皮纸 + 全文楷体 + 红绿蓝三色无底块高亮
```

**图 2 解析**：
- 在 `ortho_macro_minimal_parchment_kai.png` 实测中，古典羊皮纸、楷体标题/正文与红绿蓝三色学术极简风格同时生效。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- `minimal` 答案块与 `hobonichi` / `washi` 虚线统一跟随 `var(--hb-surface)` / `var(--hb-border)`，确保与所有纸张协调融合。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 自动化校验：`build_handbook.ts` `0 audit issues`、`tsc` 通过、`verifyData` 29/29、`verifyHomeworkHierarchy` 8/8、`verifyPracticeUI` 84/84、`verify_suite` 60/60、`vite build` 4.25s。
- 无头 Chrome 正交 E2E（`verify_all3_themes.py`）：`hobonichi + ivory/sage/grid`、`washi + lined`、`minimal + parchment + kai`、full-book 继承与暗色、`SEVERE logs: []`、移动端 `outer=[375, 375]` / `iframe=[331, 331]` 全通过。


## 第 10 轮 [2026-12-30 14:36]：去重合并手账纸张为 9 套全局纸张，并打通顶部「正文字号」实时联动讲义（v2.3.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 将原 4 种手账主题纸张去重合并进控制台原有 7 套 `PAPER_THEMES`，统一为 9 套全局纸张质感（主控制台与 14 节/整本讲义共享，亮暗双色）。
- 打通顶部「正文字号」（`14–24px`，默认 `17px`）对讲义正文的实时缩放控制，与《计量经济学》《保险精算学》完全对齐。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- [appearance.ts](file:///e:/workspace/macroeconomics-study-console/src/data/appearance.ts)：新增 `hobonichi-grid`（ほぼ日方格）与 `warm-lined`（暖纸横线），重复的纯白/素白纸归并入 `default`，总数 9 套。
- [Header.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/Header.tsx)：动态显示 `纸张质感 ({PAPER_THEMES.length})` 与 `阅读字体 ({FONT_THEMES.length})`。
- [index.css](file:///e:/workspace/macroeconomics-study-console/src/index.css) 与 [handbook-section.css](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-section.css)：新增 `hobonichi-grid` 与 `warm-lined` 亮/暗双色变量与纹理（`scripts/build_handbook.ts` 直接读取 `handbook-section.css`，无需重复改生成器）。
- [App.tsx](file:///e:/workspace/macroeconomics-study-console/src/App.tsx) 与 [HandbookCanvas.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/HandbookCanvas.tsx)：透传 `fontSize={fontSize}` 并随 `HANDBOOK_THEME_SYNC` 下发。
- [handbook-themes.js](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-themes.js)、[handbook-themes.css](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-themes.css) 与 [handbookThemes.ts](file:///e:/workspace/macroeconomics-study-console/src/data/handbookThemes.ts)：实现 `applyFontSize`、`study_handbook_fontsize_v1` 持久化、`storage` 跨标签页同步及 `--hb-user-font-size` 等比缩放。
- [verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs) 与 [verifyPracticeUI.tsx](file:///e:/workspace/macroeconomics-study-console/tests/verifyPracticeUI.tsx)：新增 9 套纸张、新纸纹、字号缩放与防耦合断言。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：修改顶部「正文字号」时，宏观讲义 iframe 字号无响应；同时原 4 套主题纸张存在重复白纸。
- **根本原因 (RCA)**：`App.tsx` 未将 `fontSize` 传入 `HandbookCanvas`，且旧版 `handbook-themes.js` 未处理 `fontSize` 字段。
- **具体解法**：打通统一消息协议并在 `handbook-themes.css` 通过 `data-hb-font-scaled="true"` 应用 `--hb-user-font-size`；两套独有暖色手账纸张并入 `PAPER_THEMES`，保持 `handbook-themes.css` 不包含 `--hb-bg` / `--hb-page` / `--hb-paper-pattern` / `--hb-font`。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    P["data-paper (9 套)"] --> C1["外层 .paper-canvas + 讲义 .sec-shell/.doc-shell"]
    F["data-font (7 套)"] --> C1
    T["data-hb-theme (5 套)"] --> C2["点缀色 / 边注 / 胶带 / 高亮色"]
    S["fontSize (14–24px)"] --> C3["--hb-user-font-size (12.2–22.2px)"]
    C1 --> Out["亮暗双色 & 整本/分章/独立页一致呈现"]
    C2 --> Out
    C3 --> Out
```
- **图解说明**：四个视觉维度完全正交解绑，任何组合均可即时生效且互不覆盖；`warm-lined` 暗色模式在 `rgb(30, 26, 22)` 底面上仍保留细微暖线与高对比标题文字。

```mermaid
stateDiagram-v2
    [*] --> Default: 默认 fontSize=17 → 15.2px
    Default --> Large: 点击 A+ 到 22 → 20.2px
    Default --> Small: 点击 A- 到 14 → 12.2px
    Large --> Default: 点击 A 恢复 17px
    Small --> Default: 点击 A 恢复 17px
    Large --> Standalone: 新窗口打开继承 localStorage=22
```
- **图解说明**：字号状态同时持久化在主站 `localStorage` 与讲义独立键 `study_handbook_fontsize_v1` 中，支持分章切换、整本切换与新窗口独立打开全程保持一致。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 经截图 `v230_macro_warm_lined_dark.png` 人工核验：暗色模式下 `warm-lined` 暖棕暗线、和纸胶带主题、`22px` 大字号标题与导语对比度清晰，循环流量示意图完整显示。
- 移动端 `375×812` 在 `22px` 大字号下外层 `[375, 375]`、iframe `[331, 331]`，零横向溢出。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 复现命令：
  ```powershell
  npx tsc --noEmit
  npx tsx tests/verifyData.ts
  npx tsx tests/verifyPracticeUI.tsx
  node verify_suite.mjs
  npm run build
  python "C:\Users\86166\.gemini\antigravity\brain\0ce36a4f-2c51-453d-a433-a55f753bd4aa\scratch\verify_all3_themes.py"
  ```
- 实测结果：`verifyData` `29 passed, 0 failed`；`verifyPracticeUI` `87 PASSED, 0 FAILED`；`verify_suite.mjs` `61 PASSED, 0 FAILED`；`vite build` 通过（`index-BglIQ4qS.js`）；Chrome E2E 全部通过（`SEVERE logs: []`，`22→20.2px` / `14→12.2px` / `17→15.2px`）。


---

## 第 11 轮 [2026-12-30 15:36]：讲义上线划词批注系统（2. 右侧眉批纸 + 柔彩 Mildliner，v2.4.0）

### 1. 本轮需求与目标 (User Intent & Goal)
- 用户选定 **「2. 右侧眉批纸 + 柔彩 (Mildliner)」** 方案，要求同步接入《宏观经济学》控制台（14 节分章 HTML 与整本 `index.html`）并更新构建脚本模板与线上部署。

### 2. 核心技术实现与代码改动 (Implementation & Changes)
- 新增 [handbook-annotations.css](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-annotations.css)（`23,439B`）与 [handbook-annotations.js](file:///e:/workspace/macroeconomics-study-console/public/handbook/handbook-annotations.js)（`51,656B`），设置 `COURSE_ID = 'macroeconomics'`，存储键 `hb_text_anno_v1:macroeconomics:<pageKey>`。
- 幂等注入 `public/handbook/index.html` 与 `public/handbook/sections/*.html`（14 节，共 15 页），并同步更新 [build_handbook.ts](file:///e:/workspace/macroeconomics-study-console/scripts/build_handbook.ts) 生成模板，确保后续重建讲义不会丢失批注资源引用。
- 更新 [HandbookCanvas.tsx](file:///e:/workspace/macroeconomics-study-console/src/components/HandbookCanvas.tsx) 新增「划词」工具栏按钮及双向消息通信。
- 更新 [verify_suite.mjs](file:///e:/workspace/macroeconomics-study-console/verify_suite.mjs)、[verifyPracticeUI.tsx](file:///e:/workspace/macroeconomics-study-console/tests/verifyPracticeUI.tsx)、[package.json](file:///e:/workspace/macroeconomics-study-console/package.json)（`2.4.0`）与 [README.md](file:///e:/workspace/macroeconomics-study-console/README.md)。

### 3. 遇到问题、根因分析与解决方案 (Issues, RCA & Fixes)
- **问题现象**：首轮 `verify_suite.mjs` 断言字面量 `hb_text_anno_v1:macroeconomics:` 失败。
- **根本原因 (RCA)**：运行脚本通过 `COURSE_ID` 动态拼接 `STORAGE_KEY`。
- **具体解法**：调整断言为校验 `COURSE_ID = 'macroeconomics'`、`hb_text_anno_v1:` 前缀及消息事件名。

### 4. 架构与机制演进图 (Architectural Evolution Diagram)

```mermaid
flowchart LR
    Gen["scripts/build_handbook.ts"] --> HTML["14 分章 HTML + index.html"]
    HTML --> CSS["handbook-annotations.css<br/>(风格2 + 柔彩)"]
    HTML --> JS["handbook-annotations.js<br/>(macroeconomics)"]
    JS <-->|"HANDBOOK_ANNO_*"| Canvas["HandbookCanvas.tsx"]
```

- **核心流向与节点拆解**：从源头构建脚本 `build_handbook.ts` 到产物 HTML、独立 CSS/JS 与 React 外壳形成完整闭环。
- **条件决策与异常分支**：独立打开单个章节 HTML 时自动挂载悬浮「划词」按钮，控制台内嵌模式下则交由顶部工具栏统一控制。
- **底层架构收益**：避免后续重跑 `build_handbook.ts` 覆盖掉批注引入标签，保证维护一致性。

```mermaid
flowchart TD
    Sel["选区结束 mouseup / touchend"] --> Check{"手写批注是否激活?"}
    Check -- "是" --> Skip["忽略本次划词"]
    Check -- "否" --> Merge["同行等高矩形合并 + 移除原生选区"]
    Merge --> Pop["弹出纯图标工具条 / 无边框书写卡"]
    Pop --> Save["更新 mark.u-anno + 右侧眉批纸 + localStorage"]
```

- **核心流向与节点拆解**：所有划词事件先经过手写模式互斥检测，再合并矩形并弹出工具条，最终同步更新正文标记、眉批与本地存储。
- **条件决策与异常分支**：手写模式下直接旁路划词逻辑，避免画笔与文本选择冲突。
- **底层架构收益**：两条批注链路（矢量手写与划词眉批）可在同一页面共存且互不干扰。

### 5. 优化改进与体验打磨 (Improvements & Enhancements)
- 全部 14 节讲义与整本 `index.html` 均已通过 `/animate` 静态审计与零外部 CDN 校验。
- 实测默认桌面布局下 iframe 宽度 `1098px`，右侧眉批纸对齐误差 `-4px`，移动端 `375×812` 零横向溢出。

### 6. 验证结果与可复现方法 (Verification & Reproduction)
- 执行命令：
  ```powershell
  Set-Location "e:\workspace\macroeconomics-study-console"
  npx tsc --noEmit; npx tsx tests/verifyData.ts; npx tsx tests/verifyPracticeUI.tsx; npx tsx verify_suite.mjs; npm run build
  python "C:\Users\86166\.gemini\antigravity\brain\0ce36a4f-2c51-453d-a433-a55f753bd4aa\scratch\verify_all3_annotations.py"
  ```
- 实测结果：`verifyData` `29 passed, 0 failed`；`verifyPracticeUI` `88 PASSED, 0 FAILED`；`verify_suite.mjs` `65 PASSED, 0 FAILED`；`vite build` 完成（`index-CBo3cxbH.js`、`HandbookCanvas-DQyAkUrv.js`）；Chrome E2E 实测 `iframeW=1098px`、细框批注零位移 `dx=0.0px, dy=0.0px`、眉批对齐 `deltaY=-4px`、`drawer: ['§1.1 第一节 宏观经济学的研究对象与方法1']`、刷新恢复 `划词 (1)`、`SEVERE logs: []`、移动端 `375×812` 零溢出（外 `[375, 375]`、内 `[331, 331]`）。
