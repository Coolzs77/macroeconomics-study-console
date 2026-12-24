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
