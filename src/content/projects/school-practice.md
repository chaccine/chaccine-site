---
title: 基于 STC89C52RC 的蓝牙遥控小车
summary: 独立完成控制板设计与焊接、C51 固件和 Android 控制端开发。通过双路 PWM 差速驱动、前后独立配平和蓝牙参数回读，实现手动遥控与自动路线控制。
status: 已完成
order: 1
featured: true
featuredOrder: 1
cardSummary: 独立完成控制板设计与焊接、C51 固件和 Android 遥控开发。针对直行跑偏，前进和倒车可分别校准左右轮，参数通过蓝牙写入并读回核对。
previewType: car
category: 硬件
tags: [PCB 设计, C51, PWM, UART, Android]
---

<link rel="stylesheet" href="/school-practice/b12.css">

<figure class="b12">
  <img src="/school-practice/drive.jpg" width="1280" height="720" alt="左侧手机打开蓝牙遥控界面，右侧是装有绿色控制板和两只黄色车轮的小车" />
  <figcaption style="font-size:0.875em;margin-top:0.5em">实车联调 · Android 控制端与小车，摄于 B 版路线演示。</figcaption>
</figure>

## 系统架构

小车采用双轮差速底盘。Android 端负责驾驶指令、路线选择和参数配置，经 HC-05 蓝牙串口模块与单片机双向通信。STC89C52RC 在车端执行路线状态机，控制两路电机，并将运动状态和配置参数回传手机。

<figure class="b12">
<div class="diagram" aria-label="车载系统架构">
<div class="unit"><b>Android · Java</b><small>遥控指令 / 参数配置 / 状态回读</small></div>
<div class="bus">↕　蓝牙 SPP</div>
<div class="unit"><b>HC-05</b><small>蓝牙串口透传</small></div>
<div class="bus">↕　UART · 9600 bit/s</div>
<div class="unit main"><b>STC89C52RC</b><small>路线状态机 · 定时器调度 · 协议解析</small></div>
<div class="branch">
<div>
<div class="bus">↑　GPIO</div>
<div class="unit"><b>K1 – K4</b><small>按键输入</small></div></div>
<div>
<div class="bus">↓　双路 PWM</div>
<div class="unit"><b>L293D</b><small>左右轮驱动</small></div></div>
<div>
<div class="bus">↓　GPIO</div>
<div class="unit"><b>声光输出</b><small>数码管 / LED<br>蜂鸣器</small></div></div>
</div></div>
<figcaption>图 1　B12 控制系统架构。车端回传运行状态与参数，轮速和距离采用开环控制。</figcaption>
</figure>

- **硬件设计**　使用嘉立创 EDA 完成原理图与 PCB 设计。L293D 双 H 桥分别驱动左右电机，方向输入控制正反转，使能端接收 PWM 调速信号。
- **嵌入式固件**　使用 Keil C51 开发。定时器 0 每约 100 μs 触发一次中断，每 100 个时隙构成一个 PWM 周期，频率约 100 Hz，占空比步进为 1 个百分点。主循环按毫秒节拍调度按键消抖、显示扫描和路线执行。
- **移动端通信**　使用 Java 开发 Android 应用，串口速率为 9600 bit/s。手机支持手动驾驶、单程试跑和参数配置，车端支持按键独立操作。

<figure class="b12"><img src="/school-practice/pcb-3d.webp" width="1920" height="1574" loading="lazy" decoding="async" alt="小车控制板 3D 顶视图">
<figcaption>图 2　嘉立创 EDA 导出的 PCB 3D 顶视图。部分元件仅显示焊盘，可与下方焊接实物对照。</figcaption>
</figure>

<figure class="b12">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:2%">
    <img src="/school-practice/board-front.jpg" width="608" height="816" loading="lazy" alt="控制板正面，顶部为四位数码管，右侧为一列 LED，下方是按键" />
    <img src="/school-practice/board-back.jpg" width="651" height="832" loading="lazy" style="height:100%;object-fit:cover" alt="控制板背面的走线和手工焊点" />
  </div>
  <figcaption style="font-size:0.875em;margin-top:0.5em">图 3　控制板焊接实物 · 元件面与焊接面，拍摄时尚未装入主控与电机驱动芯片。</figcaption>
</figure>

## Android 控制端

应用通过经典蓝牙 SPP 下发指令，HC-05 经 UART 与单片机通信。P1～P3 用于预设路线，P4 支持按住行驶、松开停车。P5 由车端按状态依次执行启动等待、前进、停稳、后退和停车。

<figure class="b12">
<div class="phones">
<div class="phone"><b>P5 · 两米往返</b>
<div class="viewport"><img alt="小车演示台 B 版 · P5 · 两米往返" src="/school-practice/round-trip.webp" width="854" height="1749" loading="lazy" decoding="async"></div></div>
<div class="phone"><b>P1–P4 · 路线与手动驾驶</b>
<div class="viewport"><img alt="小车演示台 B 版 · P1–P4 · 路线与手动驾驶" src="/school-practice/remote.webp" width="854" height="1749" loading="lazy" decoding="async"></div></div></div>
<figcaption>图 4　往返任务与路线控制。截图为手机离线预设，2 米为单程目标，4.00 秒为预设运行时间。</figcaption>
</figure>

## 关键问题与解决方案

### 双电机开环控制下的直线偏差

自动往返任务要求小车持续显示桌号，前进 2 米、后退 2 米，返回偏差不超过一个车位。实车在左右轮占空比相同时仍会偏航。由于底盘没有轮速编码器，控制器无法实时测量两轮转速差。

固件将**方向校正与距离校准分开处理**。前进、后退分别保存一组配平参数，以当前档位为基准，单侧占空比最多下调 15 个百分点。直线轨迹调好后，再根据单程实测距离修正行驶时间，调整步进为 50 ms。更换电池或地面后，可通过手机重新标定，无需重新烧录固件。

<figure class="b12">
<div class="phones">
<div class="phone"><b>前进 · 左轮 40% / 右轮 31%</b>
<div class="viewport"><img alt="小车演示台 B 版 · 前进 · 左轮 40% / 右轮 31%" src="/school-practice/forward-trim.webp" width="854" height="1749" loading="lazy" decoding="async"></div></div>
<div class="phone"><b>后退 · 左轮 40% / 右轮 38%</b>
<div class="viewport"><img alt="小车演示台 B 版 · 后退 · 左轮 40% / 右轮 38%" src="/school-practice/reverse-trim.webp" width="854" height="1749" loading="lazy" decoding="async"></div></div></div>
<figcaption>图 5　前后独立配平。以 40% 为基准，前进、后退的右轮占空比分别下调 9 和 2 个百分点。两组参数均处于待写入状态。</figcaption>
</figure>

### 共用 I/O 引脚的显示时序

四颗 LED 与四位数码管共用 P0.3～P0.6，直接切换 LED 会同时改变数码管位选。固件采用约 12 ms 的分时扫描周期，前 8 ms 依次刷新四位数字，后 4 ms 关闭段码，供自检时补亮共享 LED。每次切换数字前先关闭位选，更新段码后再选通目标位，减少显示重影。

### 蓝牙参数一致性与失联处理

联调中曾出现手机已连接 HC-05、接收计数仍为 0 字节的情况。为区分蓝牙连接、串口收发和参数生效三个环节，往返版增加了**配置校验与状态回读**。

单片机仅在空闲状态下接受通过校验和与范围检查的配置。手机写入后读取 17 字节状态帧，逐项核对桌号、往返时长及左右轮配平值。手动遥控模式下，车端约 600 ms 未收到保活指令即停车。自动路线由车端独立计时，断联后仍会继续执行，可通过板载 K4 键中止。

## 测试与验证

<figure class="b12">
<div class="pair">
<div><img src="/school-practice/ml1-low.webp" width="1500" height="1125" loading="lazy" decoding="async" alt="ML1 电机端实测波形"><small>低速档 · PWM 设定 40%</small></div>
<div><img src="/school-practice/ml1-medium.webp" width="1500" height="1125" loading="lazy" decoding="async" alt="ML1 电机端实测波形"><small>中速档 · PWM 设定 70%</small></div></div>
<figcaption>图 6　左电机 ML1 端在不同调速档位下的实测波形。照片用于定性比较，百分比为程序设定值。电机端受驱动电路和负载影响，不能直接用来读出使能端的占空比。</figcaption>
</figure>

- **硬件实测**　单片机 VCC 为 4.99 V，L293D 第 8 脚电机电源为 7.53 V。使用示波器检查四路数码管位选信号及前进、后退、左转、右转时的电机驱动波形。
- **固件与协议测试**　使用 JS51 仿真验证默认往返时序，Android 端协议测试覆盖 32 条车端回报和 240 组配置。
- **实车联调**　完成蓝牙手动遥控与自动路线演示。往返距离采用开环计时控制，实际偏差受电池电压、负载和地面摩擦影响。

项目由我负责电路设计、焊接装配、软硬件开发及实车联调，AI 辅助代码编写与测试。

## 开发复盘

[让一辆 51 单片机小车走直两米，为什么要改手机 App？](/blog/bluetooth-car-straight-line/)
