// ─────────────────────────────────────────────────────────────
// 个人资料与结构化内容
// 改网站文字优先改这里和 src/content/ 下的 Markdown。
// 不要在这里写手机号、证件照、学号、服务器 IP / 节点 / 订阅等敏感信息。
// ─────────────────────────────────────────────────────────────

export const site = {
  name: '马晨彤',
  alias: 'Chac',
  pinyin: 'Ma Chentong',
  title: '马晨彤 / Chac — 嵌入式 · 硬件 · AI 工具链',
  tagline: 'Embedded Systems × Hardware × AI Tooling',
  school: '青岛科技大学',
  schoolEn: 'Qingdao University of Science & Technology',
  major: '电子信息科学与技术',
  degree: '本科',
  period: '2024.09 – 2028.06（预计）',
  grade: '大三在读',
  direction: '嵌入式系统 · 硬件开发 · AI 工具链 · 自动化',
  cities: ['青岛', '潍坊'],
  availability: '正在寻找嵌入式 / 硬件方向的实习机会',
  github: 'https://github.com/chaccine',
  githubHandle: 'chaccine',
  email: 'chaccine@gmail.com',
  url: 'https://chaccine.dev',
  lede: '在电路与代码之间，学习把想法做成真正能运行的东西。',
  intro:
    '你好，我是马晨彤（Chac），青岛科技大学电子信息科学与技术专业大三学生。我的方向是嵌入式系统、硬件开发与 AI 工具链的结合：一边学单片机、PCB 设计和信号处理，一边用 AI 工具链和多智能体协作，把想法做成能跑的东西。这里记录我的项目、学习笔记和折腾过程。',
};

/**
 * 四个「通道」= 四个方向。颜色取自示波器的通道配色，贯穿全站：
 * 项目分类、导航、波形、状态标记都使用同一套映射。
 */
export const channels = [
  { id: 'ch1', key: 'embedded', label: '嵌入式', en: 'Embedded', wave: 'SQ', keys: 'STM32 · 51 · Keil' },
  { id: 'ch2', key: 'hardware', label: '硬件', en: 'Hardware', wave: 'SIN', keys: '嘉立创 EDA · 焊接调试' },
  { id: 'ch3', key: 'ai', label: 'AI 工具链', en: 'AI Tooling', wave: 'COS', keys: '多智能体 · 本地模型' },
  { id: 'ch4', key: 'automation', label: '自动化', en: 'Automation', wave: 'PULSE', keys: 'Python · Playwright' },
  // REF：示波器的参考通道，用来放「系统与 Web」这类不属于四个主方向的作品
  { id: 'ref', key: 'systems', label: '系统与 Web', en: 'Systems & Web', wave: 'REF', keys: 'Linux · 云服务器 · 网页' },
] as const;

export type ChannelKey = (typeof channels)[number]['key'];

export const channelOf = (key?: string) => channels.find((c) => c.key === key) ?? channels[4];

/** 首页 Hero 示波器的四条迹线 = 四个主方向 */
export const heroTraces = channels.slice(0, 4);

/**
 * 技术栈 —— 以「芯片引脚」的形式展示。
 * level 为自我评估，如实填写：熟练 / 会用 / 学过 / 入门 / 了解 / 计划中
 */
export type Skill = { name: string; level?: string };
export type SkillPort = { port: string; title: string; items: Skill[] };

export const skillPorts: SkillPort[] = [
  {
    port: 'PA',
    title: '编程语言',
    items: [{ name: 'C' }, { name: 'C++' }, { name: 'Python' }],
  },
  {
    port: 'PB',
    title: '硬件',
    items: [
      { name: '嘉立创 EDA（原理图 / PCB）', level: '熟练' },
      { name: '焊接与调试', level: '熟练' },
      { name: '示波器 / 万用表', level: '熟练' },
      { name: 'Altium Designer', level: '了解' },
      { name: 'Verilog（FIR 滤波器复现）', level: '入门' },
    ],
  },
  {
    port: 'PC',
    title: '嵌入式',
    items: [
      { name: '51 单片机', level: '学过' },
      { name: 'STM32', level: '学过' },
      { name: 'Keil', level: '熟练' },
      { name: 'STM32CubeMX + VS Code' },
      { name: 'RTOS / 嵌入式 Linux', level: '计划中' },
    ],
  },
  {
    port: 'PD',
    title: '系统与工具',
    items: [
      { name: 'Linux（Ubuntu）运维' },
      { name: 'SSH / systemd / pm2' },
      { name: 'Shell / cron' },
      { name: 'Git / GitHub' },
    ],
  },
  {
    port: 'PE',
    title: 'AI 工具链',
    items: [
      { name: '多智能体协作开发' },
      { name: 'AI 辅助代码审查与调试' },
      { name: '语音转写 / OCR 流水线' },
      { name: 'ONNX 本地模型部署' },
    ],
  },
];

export const education = {
  school: site.school,
  schoolEn: site.schoolEn,
  major: site.major,
  degree: site.degree,
  period: site.period,
  courses: ['电路', '模拟电子技术', '数字电子技术', '单片机', '信号与系统'],
};

export type Honor = { title: string; state: 'won' | 'passed' | 'pending' | 'planned'; note?: string };

export const honors: Honor[] = [
  { title: '西门子杯（Siemens Cup）', state: 'won', note: '省级三等奖' },
  { title: '大学英语四级 CET-4', state: 'passed', note: '已通过' },
  { title: '大学英语六级 CET-6', state: 'pending', note: '已参加，成绩待公布' },
  { title: '学校 AI 大赛', state: 'pending', note: '已参赛，成绩待公布' },
  { title: 'Qoder × Trae 大学生 AI 大赛', state: 'pending', note: '已参赛，成绩待公布' },
  { title: '全国大学生电子设计竞赛', state: 'planned', note: '计划大三下学期参加' },
];

export const campus = [
  {
    role: '电信 241 班 班长',
    period: '2024 – 至今',
    points: [
      '每周参加学院班团例会，整理会议内容、落实学院相关政策，转达学院与导员通知',
      '组织大一班级团建与破冰活动',
      '参与综合素质测评成绩的计算与公示、助学金评定',
      '组织公益考研讲座，为同学提供考研指导',
    ],
  },
  {
    role: '学院迎新志愿者',
    period: '多个学年',
    points: ['参与学院迎新活动'],
  },
  {
    role: '学习互助',
    period: '持续',
    points: [
      '为同学整理期末备考与考研学习资料',
      '用自己搭的「课程视频 → 笔记」流水线帮同学整理学习资料',
    ],
  },
];

/**
 * 时序图（首页「最近在做」）—— 只写真实发生过的事，日期尽量精确到月或日。
 * lane 对应通道：hardware / automation / ai / systems
 */
export type TimelineItem = { date: string; lane: ChannelKey; title: string; href?: string; state?: 'done' | 'live' | 'next' };

export const timeline: TimelineItem[] = [
  { date: '2026-11', lane: 'automation', title: '零件抓取台开发并交付使用', href: '/projects/parts-scraper/', state: 'done' },
  { date: '2026-11', lane: 'systems', title: '开始独立运维两台云服务器', href: '/projects/server-ops/', state: 'live' },
  { date: '2026-11-29', lane: 'ai', title: '课程视频 → 笔记流水线首次跑通', href: '/projects/ai-learning-pipeline/', state: 'done' },
  { date: '2026-12-02', lane: 'ai', title: '247 页扫描教材转成 Markdown', href: '/projects/ai-learning-pipeline/', state: 'done' },
  { date: '2026-12', lane: 'ai', title: '抠图流水线：GPU 加速与盲测', href: '/projects/matting-pipeline/', state: 'live' },
  { date: '2026-12-11', lane: 'hardware', title: '信号发生器 V2.0：加入 ADC 调理级', href: '/projects/signal-generator/', state: 'live' },
  { date: '2026-12-14', lane: 'systems', title: 'chaccine.dev 上线', href: '/blog/hello-chaccine-dev/', state: 'done' },
];

/** 接下来（计划，均未完成） */
export const nextUp = [
  '信号发生器焊接与实测，补上波形、频率与幅值数据',
  '学习 RTOS 与嵌入式 Linux',
  '大三下学期参加全国大学生电子设计竞赛',
  '寒假与暑期实习（计划中）',
];
