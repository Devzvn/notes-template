# 笔记模板

之后新建的笔记项目都从这里复制。页面样式来自 [Deep Agents 实战](https://github.com/datawhalechina/deepagents-in-action) 的在线站点：暖纸色背景、暗金分隔、居中正文、右侧目录、深浅色切换。课程正文没有带过来，网站源代码原仓库声明为 MIT。

## 新开一本笔记

1. 复制这个仓库，改成新的项目名。
2. 编辑 `src/site.ts`：站名、作者、简介、GitHub 地址、分组。
3. 删掉 `src/content/notes/` 里的示例，放入自己的 Markdown。
4. 在 GitHub 仓库设置里把 Pages 的 Source 选成 GitHub Actions，推到 `main`。

每篇笔记的开头：

```yaml
---
title: 标题
section: 入门
order: 1
description: 首页卡片上的一句话。
published: true
---
```

`section` 要和 `src/site.ts` 的分组标题一致。`published: false` 会在目录里显示为即将发布。

## 本地预览

需要 Node.js 22.12 或更高版本。

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## 发布路径

普通仓库发布到 `https://<用户名>.github.io/<仓库名>/`，工作流会自动加上对应的 `base`。仓库名是 `<用户名>.github.io` 时，站点在根路径。
