---
title: 发布到 GitHub Pages
section: 发布
order: 3
description: 推到 main 之后，Actions 会构建静态页面并发布。
published: true
---

仓库里已经放好 `.github/workflows/deploy.yml`。它在推送到 `main` 时安装依赖、构建，再把 `dist` 交给 GitHub Pages。

## 发布前

1. 在 GitHub 仓库的 Settings → Pages 里，把 Source 设为 GitHub Actions。
2. 如果仓库名不是 `<用户名>.github.io`，工作流会把站点基路径设成 `/仓库名/`。
3. 个人站点仓库（仓库名以 `.github.io` 结尾）使用根路径 `/`。

本地先确认能构建成功：

```bash
npm run build
npm run preview
```

## 和模板的关系

这个仓库就是模板。下一本笔记不要在这里继续堆内容，复制整个仓库，改 `src/site.ts`，换掉 `src/content/notes/` 里的示例，再推到一个新的 GitHub 仓库。页面样式保持不变，变的只有笔记本身。
