---
title: AI 学习流水线
summary: 把课程视频和扫描教材整理成可检索的笔记。已跑通一集课程，完成 247 页教材的转换。
status: 持续迭代中
order: 3
category: AI 工具
cover: /ai-learning-pipeline.png
tags: [语音转写, OCR, Notion, MinerU, Python]
---

## 两条流水线

### 视频 → 笔记

把 Bilibili 收藏夹里的课程视频下载音频，用语音识别模型（FunASR SenseVoice）转写成文字稿，再由大模型纠错、结构化整理，存入 Notion 知识库，方便复习和检索。已用嘉立创 EDA 课程的一集做过完整验证。

### 教材 → Markdown

用 MinerU 云端模型把扫描版教材 PDF 解析成结构化 Markdown，按章节切分后喂给 AI 做答疑和复习材料。我把一本 247 页的扫描教材分两批转换，合并后按 8 章拆分。这样复习时可以直接选取对应章节，减少一次送入模型的无关内容。

## 意义

课程资料从「看过就忘」变成「可搜索、可提问」的个人知识库，期末复习时能直接定位知识点。
