# chaccine.dev — 马晨彤 / Chac 个人网站

Astro 静态站，内容以 Markdown 为主。部署目标：GitHub 仓库 + Cloudflare Pages + 自定义域名 `chaccine.dev`。

> 给 AI 助手的话：改网站内容优先改 Markdown 和 `src/data/site.ts`，不要动布局/样式，除非明确要求改设计。不要往网站里写手机号、证件照、服务器 IP/节点/订阅等敏感信息。未完成项目状态如实标注，不要写成已完成。

## 目录结构

```
src/
  data/
    site.ts        # 个人资料、技能、荣誉、校园经历（改文字先看这里）
    content.ts     # 读取 Markdown 内容的逻辑，一般不用改
  content/
    projects/      # 每个项目一个 .md，文件名即 URL，如 parts-scraper.md → /projects/parts-scraper/
    blog/          # 每篇博客一个 .md，文件名即 URL，如 hello.md → /blog/hello/
  pages/           # 页面模板：index / projects / blog / about
  layouts/         # 全站布局与导航
  components/      # 项目筛选、文章与首页共用组件
  styles/          # global.css 为通用排版，palette.css 定义配色，orbit.css 用于首屏
public/            # 静态文件（favicon 等），放这里的文件以 /文件名 访问
```

## 如何改内容

### 改个人介绍 / 技能 / 荣誉

编辑 `src/data/site.ts`。

### 新增或修改项目

在 `src/content/projects/` 新建或编辑 `.md` 文件，格式：

```markdown
---
title: 项目名
summary: 项目简介
highlight: 一句话成果或当前进度
status: 进行中 / 已完成 / 课程设计（如实标注）
order: 7
category: 硬件
tags: [标签1, 标签2]
---

正文用 Markdown 写，## 是小标题。
```

`order` 越小在列表越靠前。首页自动展示前 3 个项目。

### 新增博客文章

在 `src/content/blog/` 新建 `.md` 文件，格式：

```markdown
---
title: 文章标题
summary: 一句话摘要
date: 2026-12-14
tags: [标签]
---

正文……
```

博客列表按 `date` 倒序，首页自动展示最新 3 篇。

## Chac Orbit D2 预览版

两套星球光线素材在 public/orbit-*.webp。卫星菜单、轨道节点以及点击后启动的环境音位于首页。修改首页章节时请同步更新 stops 数组和 Sections.astro。

首页项目取自 Markdown，按 order 排序并展示前三项。highlight 用于首屏短文案，缺省时使用 summary。分类和进度分别取自 category 和 status。ProjectArt.astro 根据文件名显示主题线稿，线稿只作示意。

首页的实习意向、技术标签和简介由 site.ts 中的 availability、cities、focus、bio 控制。昼夜偏好只保存在本机，与原 D 版分开。

## 本地开发

```bash
npm install
npm run dev      # 本地预览，默认 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

## 部署（Cloudflare Pages）

1. 把本目录推到 GitHub 仓库（例如 `chaccine/chaccine.dev`）。
2. Cloudflare 控制台 → Workers & Pages → Create → Pages → Connect to Git，选择该仓库。
3. 构建设置：Framework preset 选 **Astro**；Build command `npm run build`；Build output directory `dist`。
4. 部署成功后，在 Pages 项目 → Custom domains 添加 `chaccine.dev`（以及可选的 `www.chaccine.dev`）。
5. 按 Cloudflare 提示在域名注册商（Name.com）处添加 DNS 记录，或把域名 NS 改为 Cloudflare 的。HTTPS 证书由 Cloudflare 自动签发。

之后每次 `git push` 到主分支，Cloudflare Pages 自动重新构建上线（约 1–2 分钟）。其他分支推送会生成预览链接，确认无误再合并到主分支。

## 回滚

- **改错了内容**：`git revert <提交号>` 后推送，网站自动回到之前状态，历史记录保留。
- **紧急恢复**：Cloudflare Pages 项目 → Deployments，找到上一个正常版本，点「Rollback to this deployment」，不用改代码。
- **查看历史**：`git log` 或 GitHub 仓库的提交记录，谁改了什么一清二楚。

## 域名备忘

- `chaccine.dev` 通过 GitHub Student Developer Pack 的 Name.com 权益领取，首年免费，自动续费已关闭。
- 到期日：2027-12-13。到期前如需保留，提前转出到便宜注册商（如 Cloudflare Registrar）续费；不续费则到期失效，无其他损失。
