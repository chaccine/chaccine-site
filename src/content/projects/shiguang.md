---
title: 拾光系列
summary: 记录个人成长与动手实践的作品集合：一边是持续打磨的网页互动作品，一边延伸出专门用来做个人记录的离线软件拾光 SHIGUANG。
status: 个人项目 · 持续更新
order: 7
category: Web
tags: [Web, JavaScript, GitHub Pages, Rust, Tauri]
---

## 关于拾光系列

拾光系列是我记录个人成长与动手实践的作品集合。这些网页小作品大多是边学边做留下的练习，从单个页面的小工具，到合并重建、补齐测试和双端适配的互动项目，每一步都算是拾光。系列里还有一个同名的离线软件「拾光 SHIGUANG」，专门用来做个人记录。

开发方式是 AI 辅助编程：我负责想法、设计和验收，AI 负责大部分代码实现。

## 网页互动作品

以下作品都可以在浏览器里直接打开，电脑和手机都能用。

### 电子与逻辑相关

- [电子工科互动实验台 ee-lab](https://chaccine.github.io/ee-lab/)：由原来的电子小工具箱、示波器和粒子物理三个小作品合并重建，包含电路计算台、双通道示波器和电磁场粒子实验室，支持 RC 计算结果一键导入示波器观察滤波波形等跨模块联动。
- [焊接大师 hanjie](https://chaccine.github.io/hanjie/)：网页焊接练习游戏，九块电路板课程与自由沙盒，后来补上了吸锡带返修、助焊剂、烙铁温控和通电排障。
- [门电路工坊 luoji](https://chaccine.github.io/luoji/)：逻辑门闯关与电路沙盒，四章 24 关，后来重写了界面，加上逻辑时间轴波形和真值表实时高亮。
- [元件合成 hecheng](https://chaccine.github.io/hecheng/)：手机竖屏合成小游戏，从电阻一路合成到 CPU。
- [频谱 pinpu](https://chaccine.github.io/pinpu/)：纯前端音乐频谱可视化，五种视觉模式与多套主题。

### 三维互动与创意页面

- [晴间街角 komorebi-street-corner](https://chaccine.github.io/komorebi-street-corner/)：可以旋转、缩放、探索的三维微缩街景。
- [HONEY No.001 · TOYVERSE](https://chaccine.github.io/toyverse-honey/)：月面潮玩「哈尼」的 3D 互动展柜。

GitHub：[github.com/chaccine](https://github.com/chaccine)

## 拾光 SHIGUANG

拾光 SHIGUANG 是一个本地离线的个人时光博物馆应用，用 Rust、TypeScript 和 Tauri v2 开发，目前聚焦 Android 首版的开发与试装。

- 数据保存在本机，不做云同步
- 不接入 AI
- 支持完整的手动备份，备份文件为 `.sgbak`，可选口令加密

首版还在整理中，暂时不提供体验链接。

源码：[github.com/chaccine/shiguang](https://github.com/chaccine/shiguang)
