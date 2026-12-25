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

- [电子工科互动实验台 ee-lab](https://chaccine.github.io/ee-lab/)：由原来的电子小工具箱、示波器和粒子物理三个小作品合并重建，现已升级到 v3.0，共 13 个工程模块：电路计算台、双通道示波器和电磁场粒子实验室之外，新增伯德图频响分析，以及运放、555 定时器、PCB 载流、电源热校核和贴片元件解码等工程速查工具，支持 RC 计算结果一键导入示波器观察滤波波形等跨模块联动，并能导出 BOM Markdown 设计单。
- [焊接大师 hanjie](https://chaccine.github.io/hanjie/)：网页焊接练习游戏，九块电路板课程与自由沙盒，后来补上了吸锡带返修、助焊剂、烙铁温控和通电排障。
- [门电路工坊 luoji](https://chaccine.github.io/luoji/)：逻辑门闯关与电路沙盒，四章 24 关，后来重写了界面，加上逻辑时间轴波形和真值表实时高亮。
- [元件合成 hecheng](https://chaccine.github.io/hecheng/)：手机竖屏合成小游戏，从电阻一路合成到 CPU。v3.0 把 10 级元件重绘成微距摄影质感的拟真圆球，统一了精细 SVG 图标，并针对 Windows Edge 优化了渲染帧率。
- [VoltRun 电路跑酷](https://chaccine.github.io/voltrun/)：黑油沉金 PCB 风格的脉冲跑酷游戏，以 STM32F4、ESP32-S3 和 NE555 主板作背景，带 0.22× 子弹时间、12 关挑战和关卡编辑器。

### 音乐、声景与治愈书桌

- [频谱 pinpu](https://chaccine.github.io/pinpu/)：纯前端音乐频谱可视化。v3.0 重做了视觉模式（霓虹镜像柱、星环脉冲、色散示波、引力星云、极光山脉和专业分析），并支持实时采集电脑外放或浏览器标签页的声音。
- [PINPU MK-II 荧光声学台](https://chaccine.github.io/pinpu-hifi/)：频谱的 Hi-Fi 工业复古姊妹版，主打 VFD 荧光频谱和双声道物理模拟指针 VU 表，同样支持实时采集电脑外放或标签页声音。
- [SynthBoy 掌机合成器](https://chaccine.github.io/synthboy/)：OP-1 × Braun 极简工业风的网页掌机合成器与磁带工作站，支持多波形合成、步进音序和实时演奏。
- [DeskScape 书桌壁纸库](https://chaccine.github.io/deskscape/)：v3.0 做成了可扩展的多风格治愈书桌壁纸库，收录北欧森系 3D PBR 窗景桌、京町雨夜 2.5D 手绘书桌和雨窗诗篇 GLSL 擦雾解压台三张书桌，可以像换壁纸一样无缝切换，并配有经过低通处理的柔和雨声。

### 三维互动与创意页面

- [晴间街角 komorebi-street-corner](https://chaccine.github.io/komorebi-street-corner/)：可以旋转、缩放、探索的三维微缩街景。v2.0 加入清晨、午后、黄昏、深夜 4 个时辰与晴天、细雨、樱花、落雪 4 种天气，随天气联动的 4 轨环境音混音台，8 处互动彩蛋，以及带胶片滤镜的明信片拍照导出。
- [HONEY No.001 · TOYVERSE](https://chaccine.github.io/toyverse-honey/)：月面潮玩「哈尼」的 3D 互动展柜。v2.0 升级为可实时定制材质涂装与灯光的 3D 互动展台，并加入多套展台、盲盒与收藏槽、收藏海报导出。
- [Gravity Forge 星系引力沙盒](https://chaccine.github.io/gravity-forge/)：电影级的 N 体星系碰撞与轨道演化沙盒，配有可以自由抛射天体、调节参数的宇宙导演台。
- [Gravity Forge · Gargantua 黑洞观测台](https://chaccine.github.io/gravity-forge-gargantua/)：Gravity Forge 的姊妹作品，《星际穿越》风格的黑洞引力透镜与吸积盘深空观测台。
- [Alchemixel 像素炼金沙盒](https://chaccine.github.io/alchemixel/)：暗黑发光魔法风的落沙炼金沙盒，有 33 种元素，并提供 20 种连锁反应的探索图鉴。

GitHub：[github.com/chaccine](https://github.com/chaccine)

## 拾光 SHIGUANG

拾光 SHIGUANG 是一个本地离线的个人时光博物馆应用，用 Rust、TypeScript 和 Tauri v2 开发，目前聚焦 Android 首版的开发与试装。

- 数据保存在本机，不做云同步
- 不接入 AI
- 支持完整的手动备份，备份文件为 `.sgbak`，可选口令加密

首版还在整理中，暂时不提供体验链接。

源码：[github.com/chaccine/shiguang](https://github.com/chaccine/shiguang)
