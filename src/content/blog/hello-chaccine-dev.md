---
title: 这个网站是怎么搭起来的
summary: chaccine.dev 上线记录：学生包免费域名 + Astro + GitHub + Cloudflare Pages，一套零成本、可回滚、AI 能直接改内容的个人站方案。
date: 2026-12-14
tags: [建站, Astro, Cloudflare]
---

## 域名：免费领的

`chaccine.dev` 是通过 GitHub Student Developer Pack 的 Name.com 权益领取的，首年免费。领取后第一件事是关掉自动续费——续费价一年 22.99 美元，到期前转到便宜的注册商续费，或者不用了就放它过期，零损失。

## 技术栈

- **Astro**：静态站点生成器，写 Markdown 就能发文章，构建快、产物干净
- **GitHub**：代码和内容都放在仓库里，每次修改都有记录，改坏了可以回滚
- **Cloudflare Pages**：连接 GitHub 仓库后自动构建部署，推送即上线，免费且国内访问相对稳定
- **自定义域名**：在 Cloudflare Pages 里绑定 chaccine.dev，HTTPS 证书自动签发（.dev 后缀强制 HTTPS，正好）

## 为什么这样搭

最大的好处是**内容就是文件**。以后我让任何 AI 帮我更新网站，它只需要改仓库里的 Markdown 文件并推送，网站自动更新；改错了，Git 回滚或者 Cloudflare 部署记录一键切回旧版本。

## 接下来

- 把项目页补充实测数据和截图
- 博客记录学习笔记和踩坑
- 期末考完再慢慢打磨样式
