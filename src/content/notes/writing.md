---
title: 写一篇笔记
section: 写作
order: 2
description: 新增一个 Markdown 文件，填好标题、分组和顺序，它就会出现在目录里。
published: true
---

每一篇笔记是 `src/content/notes/` 下的一个 Markdown 文件。文件名会变成网址，例如 `writing.md` 对应 `/notes/writing/`。

## 文件开头

```yaml
---
title: 这篇笔记的标题
section: 写作
order: 2
description: 显示在首页卡片上的一句说明。
published: true
---
```

- `section` 必须是 `src/site.ts` 里已有的分组。
- `order` 决定目录和上一篇 / 下一篇的顺序，数字小的在前。
- `published: false` 时，卡片会留在目录里，但显示为即将发布，不能点开。

## 正文里可以用的

标题按级别分开。二级标题有下划线，三级标题左侧是金色竖线，四级标题改成金色小字。二级和三级会进入右侧目录，四级只留在正文里。完整对照见 [正文样式一览](/notes/styles/)。

### 三级标题

左侧的竖线用来和上面的二级标题分开，读长文时能看出这一节还在上一节里面。

#### 四级标题

四级不再进目录，只在正文里把一个小节再拆开。

> 一句需要单独放下的原话，用引用。

引用、列表、表格和代码块都使用同一套排版。图片放在 `public/` 里，用站点根路径引用。构建时 Astro 会带上 `base`，所以在 Markdown 里写绝对路径前，先确认 `astro.config.mjs` 的 `base`。本地预览时 `base` 默认是 `/`。

写完保存即可。不用改布局组件。
