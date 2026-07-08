# 无声处

一个用 Astro 搭建的简约个人博客，适合发布日志、随笔、读书笔记和技术帖子。

## 常用命令

```sh
npm install
npm run dev
npm run build
npm run preview
```

本地预览地址通常是 `http://127.0.0.1:4321`。

## 发布新帖子

在 `src/content/posts` 里新增一个 Markdown 文件：

```md
---
title: 一篇新的日志
description: 这篇文章的简短摘要。
date: 2026-07-08
tags: ["生活", "阅读"]
---

这里写正文。
```

提交并推送到 GitHub 后，GitHub Pages 会通过 `.github/workflows/deploy.yml` 自动构建并发布。

## 个性化

- 修改站点名和导航：`src/layouts/BaseLayout.astro`
- 修改首页：`src/pages/index.astro`
- 修改关于页：`src/pages/about.astro`
- 修改样式：`src/styles/global.css`
- 修改封面图：`public/images/hero-writing.png`
