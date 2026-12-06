---
title: 欢迎使用这套笔记模板
section: 入门
order: 1
description: 本地跑起来，确认首页、阅读页和深浅色都是你要的样子。
published: true
---

> 这是一本空白笔记的第一页。页面已经就位，接下来只需要换成你自己的标题和正文。

## 它长什么样

首页是目录：左侧说明这本笔记是什么，右侧是三条起步路径，下面按分组列出每一篇。点进一篇之后，正文居中，宽屏右侧有本页目录，文末可以去上一篇或下一篇。

颜色停在暖纸色和暗金上。标题用黑体，代码用等宽字体。右上角可以切换深色。

## 本地打开

在仓库根目录执行：

```bash
npm install
npm run dev
```

浏览器打开终端里给出的地址。改完 Markdown 后页面会自己刷新。

## 换成你的笔记

| 要改的 | 文件 |
| --- | --- |
| 站名、作者、简介、GitHub | `src/site.ts` |
| 分组名称和颜色 | `src/site.ts` 里的 `sections` |
| 每一篇笔记 | `src/content/notes/*.md` |
| 发布到哪个地址 | `astro.config.mjs`，或交给 GitHub Actions |

分组名要和笔记 frontmatter 里的 `section` 对得上。对不上的笔记不会出现在首页。
