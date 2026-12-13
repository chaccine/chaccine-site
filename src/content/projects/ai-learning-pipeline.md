---
title: AI 学习流水线
summary: 把学习资料自动变成可检索笔记：Bilibili 收藏视频转写整理成 Notion 笔记，教材 PDF 用 MinerU OCR 转成 AI 可读的 Markdown。
status: 持续迭代中
order: 4
tags: [语音转写, OCR, Notion, MinerU, Python]
---

## 两条流水线

### 视频 → 笔记

把 Bilibili 收藏夹里的课程视频下载音频，用语音识别模型（FunASR SenseVoice）转写成文字稿，再由大模型纠错、结构化整理，存入 Notion 知识库，方便复习和检索。已用嘉立创 EDA 课程的一集做过完整验证。

### 教材 → Markdown

用 MinerU 云端模型把扫描版教材 PDF 解析成结构化 Markdown，按章节切分后喂给 AI 做答疑和复习材料。已完成一本 247 页教材的完整转换（分卷处理、合并、章节拆分）。

## 意义

课程资料从「看过就忘」变成「可搜索、可提问」的个人知识库，期末复习时能直接定位知识点。
