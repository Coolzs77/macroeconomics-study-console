# 《宏观经济学》备考控制台

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.3-61dafb)
![Vite](https://img.shields.io/badge/Vite-6.4-646cff)
![KaTeX](https://img.shields.io/badge/KaTeX-0.19-329999)

面向《宏观经济学》课程期末复习的实体纸张风格 Web 备考控制台与 100 分全真模拟考试应用，支持单数据源离线 Markdown 全书导出。

## 数据来源与章节体系

本项目整合三类真实课程资料，出处透明标注：
- **第 1–6 章（核心主线）**：源自 `E:\soft\Keji\资源库\宏观经济学` 40 份课堂纯图 PPTX，经精确图像哈希去重（剔除 79 页重复副本帧）与动画渐进帧视觉去重（合并 35 帧）后保留 540 页，通过 RapidOCR 识别并按授课章节重组为 6 个标准章节 `.pptx`/`.pdf`。
- **第 7–8 章（高频补齐）**：针对课堂 PPTX 未覆盖章节，以马工程《西方经济学（下册）（第2版）》官方目录为骨架，结合《宏观经济学【蜂考突击课】》补齐奥肯定律、菲利普斯曲线、索洛增长模型与蒙代尔-弗莱明模型。

## 系统架构

```mermaid
flowchart LR
    Raw["课堂 40 份纯图 PPTX<br/>+ 马工程教材 + 蜂考 PDF"] --> Data["src/data/*<br/>40速记 / 12例题 / 124专项 / 100分模考"]
    Data --> Web["React + Vite + KaTeX<br/>实体纸张复习控制台"]
    Data --> MD["scripts/export_review_md.ts<br/>docs/宏观经济学_期末复习全书汇总.md"]
    Web --> Sync["localStorage + Portal 云同步"]
```

## 快速上手

```powershell
# 安装依赖
npm install

# 本地开发预览
npm run dev

# 导出单文件离线 Markdown 复习全书
npx tsx scripts/export_review_md.ts

# 运行全套自动化校验与生产构建
npx tsx tests/verifyData.ts
npx tsx tests/verifyHomeworkHierarchy.ts
npx tsx tests/verifyPracticeUI.tsx
npm run build
```

## 更新日志 (Changelog)

| 版本 | 日期 | 说明 |
| :--- | :--- | :--- |
| `v1.0.0` | 2026-12-24 | 完成 40 份课迹 PPTX 去重分章（540 页 -> 6 章 PPTX/PDF）、8 章四维题库（176 条学习条目 + 100 分模考）、离线全书 Markdown 导出及双端真机验收。 |
