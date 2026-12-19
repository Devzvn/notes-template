---
title: 正文样式一览
section: 写作
order: 3
description: 把标题、列表、表格、代码、公式、图表和运行结果放在同一页，方便对照排版。
published: true
---

这一页把本站正文会用到的样式集中放在一起。公式由 KaTeX 0.19.1 渲染，图表由 Mermaid 12.4.1 渲染，代码高亮由 Astro 6.2.2 自带的 Shiki 处理。右上角可以切换深色，宽屏右侧目录只收录二级和三级标题。

## 段落与强调

普通段落用来写连续的说明。行距比较宽，适合中文长文。同一段里可以出现 **粗体**、*斜体*、***粗斜体***、~~删除线~~，以及行内代码 `site.ts`。链接保持蓝色，例如 [回到首页](/) 和 [Astro 文档](https://docs.astro.build/)。

自动识别的网址也会变成链接：https://github.com/datawhalechina/deepagents-in-action

脚注用来补充一句旁注。[^note]

[^note]: 脚注会出现在正文末尾，点编号可以跳过去，再点回去。

## 标题层级

二级标题带金色下划线，并进入右侧目录。

### 三级标题

三级标题左侧有金色竖线，同样进入目录。

#### 四级标题

四级标题改成金色小字，只留在正文里。

##### 五级标题

五级标题回到正文颜色，字号更小。

###### 六级标题

六级标题用等宽字体和较淡的颜色，适合当作更细的标记。

## 列表

无序列表：

- 第一项
- 第二项
  - 嵌套的一项
  - 嵌套的另一项
    - 再往里一层
- 第三项里可以有 **粗体** 和 `行内代码`

有序列表：

1. 先写标题和分组
2. 再写正文
   1. 小节用三级标题
   2. 更细的拆分用四级标题
3. 保存后页面会刷新

任务列表：

- [x] 首页目录
- [x] 阅读页三栏
- [ ] 按自己的专栏改 `src/site.ts`

列表里也可以放图片：

- ![列表中的站点标志](/imgs/logo.svg)

## 引用

> 一句需要单独放下的原话，用引用。

> 引用可以有两段。
>
> 第二段仍然留在同一块底色里，左侧是金色竖线。

> 外层引用
>
> > 内层引用用来看嵌套时的边距和颜色。

## 表格

| 样式 | 出现位置 | 说明 |
| --- | --- | --- |
| 二级标题 | 正文、右侧目录 | 下划线分隔大节 |
| 三级标题 | 正文、右侧目录 | 左侧金色竖线 |
| 行内代码 | 段落、列表、表格 | 浅金底色 |
| 代码块 | 正文 | 深色底，可横向滚动或折行 |

对齐方式：

| 左对齐 | 居中 | 右对齐 |
| :--- | :---: | ---: |
| 标题 | 目录 | 12 |
| 代码 | 公式 | 7 |

## 代码

行内代码和代码块分开。下面是一段 JavaScript：

```javascript
const nums = [2, 4, 6, 8];
const squares = nums.map((n) => n * n);
console.log('squares:', squares.join(' '));
console.log('sum:', squares.reduce((a, b) => a + b, 0));
```

<div class="run-result">
<p>运行结果</p>
<pre><code>squares: 4 16 36 64
sum: 120</code></pre>
</div>

Python 打印里如果出现 `<`、`>`、`&`，运行结果里要写成转义后的字符：

```python
print("a < b && c > d")
print(f"{'name':<8} {'score':>5}")
print(f"{'alice':<8} {98:>5}")
print(f"{'bob':<8} {87:>5}")
```

<div class="run-result">
<p>运行结果</p>
<pre><code>a &lt; b &amp;&amp; c &gt; d
name     score
alice       98
bob         87</code></pre>
</div>

其他常见语言：

```bash
npm install
npm run dev
```

```sql
SELECT title, section, published
FROM notes
WHERE published = 1
ORDER BY order_no;
```

```json
{
  "name": "notes-template",
  "private": true
}
```

```yaml
title: 正文样式一览
section: 写作
order: 3
published: true
```

没有语言标识的代码块：

```
plain text block
第二行保持原样
```

很长的一行用来看折行：

```text
这一行故意写得很长，用来确认代码块在窄屏上会折行，而不会把整页撑出横向滚动条。后面再补一些字：暖纸色背景、暗金分隔、居中正文、右侧目录、深浅色切换。
```

## 公式

行内公式跟在句子里，例如向量 $\mathbf{x} \in \mathbb{R}^{d}$，以及 $e^{i\pi} + 1 = 0$。

独立公式单独成行：

$$
\operatorname{softmax}(z_i) = \frac{e^{z_i}}{\sum_{j=1}^{K} e^{z_j}}
$$

矩阵和求和：

$$
A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

较长的公式可以横向滚动：

$$
\begin{aligned}
L(\theta) &= \frac{1}{N} \sum_{i=1}^{N} \ell\bigl(f_\theta(x_i), y_i\bigr) \\
\theta &\leftarrow \theta - \eta \nabla_\theta L(\theta)
\end{aligned}
$$

## 图表

流程图：

```mermaid
flowchart LR
  A[Markdown] --> B[Astro 构建]
  B --> C[静态页面]
  C --> D[GitHub Pages]
```

时序图：

```mermaid
sequenceDiagram
  participant 读者
  participant 页面
  participant 目录
  读者->>页面: 打开一篇文章
  页面->>目录: 标出当前小节
  目录-->>读者: 右侧高亮
```

## 图片

单独一张图会居中，宽度不超过正文：

![站点标志](/imgs/logo.svg)

带链接的图片：

[![站点标志](/imgs/logo.svg)](/)

## 分隔线

上面是图片，下面换一块内容。

---

分隔线之后可以继续写段落。

## 其他 HTML

<details>
<summary>折叠起来的补充说明</summary>
<p>如果正文里直接写 HTML，这一块也能用来看默认排版是否还能接受。</p>
</details>

键盘按键可以写成 <kbd>Ctrl</kbd> + <kbd>K</kbd>。上标和下标：H<sub>2</sub>O，x<sup>2</sup>。
