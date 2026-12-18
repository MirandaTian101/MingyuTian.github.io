# 个人学术网站编辑指南

这份文档面向**不需要编程基础**的使用者。你不需要理解网页是如何运行的，只需要改文字、替换照片或 PDF，就可以维护这个网站。

网站是一个纯静态页面：没有后台、没有数据库、没有构建步骤。编辑并保存文件后，刷新浏览器就能看到变化。

> **重要：编辑前先备份。**  
> 把整个 `mingyu-academic-site` 文件夹复制一份，改名为 `mingyu-academic-site-backup-日期`。如果误删了标签或把页面改乱，直接用备份文件夹恢复即可。

---

## 目录

1. [先认识文件](#1-先认识文件)
2. [推荐工具与预览方式](#2-推荐工具与预览方式)
3. [三分钟上手](#3-三分钟上手)
4. [页面结构地图](#4-页面结构地图)
5. [HTML 最小知识](#5-html-最小知识)
6. [常改内容：首页](#6-常改内容首页)
7. [常改内容：About 与教育经历](#7-常改内容about-与教育经历)
8. [常改内容：Research](#8-常改内容research)
9. [常改内容：Publications](#9-常改内容publications)
10. [常改内容：Talks](#10-常改内容talks)
11. [常改内容：Teaching 与 Service](#11-常改内容teaching-与-service)
12. [常改内容：Awards 与 Beyond](#12-常改内容awards-与-beyond)
13. [换照片](#13-换照片)
14. [换 CV](#14-换-cv)
15. [改邮箱、ORCID 和链接](#15-改邮箱orcid-和链接)
16. [颜色、字体和整体样式](#16-颜色字体和整体样式)
17. [添加一个新栏目](#17-添加一个新栏目)
18. [删除内容或栏目](#18-删除内容或栏目)
19. [改网站标题和搜索描述](#19-改网站标题和搜索描述)
20. [发布上线](#20-发布上线)
21. [常见问题排查](#21-常见问题排查)
22. [编辑完成前的检查清单](#22-编辑完成前的检查清单)
23. [备份与恢复](#23-备份与恢复)

---

## 1. 先认识文件

网站文件夹的结构如下：

| 文件或文件夹 | 作用 | 通常需要改吗 |
| --- | --- | --- |
| `index.html` | 全部文字、栏目、链接和照片位置 | **需要改文字时改这里** |
| `styles.css` | 颜色、字体、字号、间距、手机适配 | 改配色或样式时改 |
| `script.js` | 手机菜单、滚动动画、复制邮箱等交互 | 一般不需要改 |
| `assets/` | 照片、CV、字体、图标 | 换照片、换 CV 时改 |
| `assets/mingyu-tian-portrait.jpg` | 首页左侧的会议照片 | 可替换 |
| `assets/mingyu-tian-graduation.jpg` | 首页右侧的毕业照片 | 可替换 |
| `assets/mingyu-tian-orchestra.jpg` | Beyond the lab 中的乐团照片 | 可替换 |
| `assets/Mingyu_Tian_CV.pdf` | 下载用的 CV | 可替换 |
| `README.md` | 项目简介和部署说明 | 一般不需要改 |
| `EDITING-GUIDE.md` | 本指南 | 不需要改 |

**最核心的一句话：** 改网站内容，主要只需要编辑 `index.html`。

不要随意重命名 `styles.css`、`script.js`、`assets/` 文件夹。页面通过这些文件名找到它们。网站上线后，服务器通常区分文件名大小写，所以也要保持文件名的大小写一致。

---

## 2. 推荐工具与预览方式

### 2.1 推荐使用 VS Code

推荐安装免费的 **Visual Studio Code**：

- 官网：<https://code.visualstudio.com/>
- 中文界面可选，但不影响编辑。
- 它可以显示行号、给标签配对着色、搜索和替换整个文件夹里的内容，也会提示文件是否保存成功。

使用方法：

1. 打开 VS Code。
2. 选择 **File → Open Folder…**。
3. 选择 `mingyu-academic-site` 文件夹。
4. 在左侧文件列表里点击 `index.html`。
5. 按 `Cmd + F` 搜索要修改的文字。
6. 修改后按 `Cmd + S` 保存。

### 2.2 也可以用 TextEdit，但不推荐 Word、Pages、WPS

可以使用 macOS 自带的 TextEdit，但要注意：

- 先选择 **Format → Make Plain Text**（纯文本）。
- 确保文件保存为 UTF-8 编码。
- 不要使用 Word、Pages、WPS 编辑 HTML，它们会插入隐藏格式、把英文引号替换成中文引号，容易破坏网页代码。

### 2.3 如何预览

直接双击网站文件夹里的 `index.html`，浏览器就会打开网站。

改完并保存 `index.html` 后：

- 回到浏览器按 `Cmd + R` 刷新。
- 如果看起来没有变化，按 `Cmd + Shift + R` 强制刷新。
- 保存后仍没有变化时，先检查是不是改错了文件，或者编辑器里还显示未保存的小圆点。

预览时不需要联网。照片、字体、CV 都已经放在本地，双击 `index.html` 就能正常显示。

---

## 3. 三分钟上手

第一次编辑，建议按这个顺序：

1. 备份整个文件夹。
2. 用 VS Code 打开 `mingyu-academic-site`。
3. 打开 `index.html`。
4. 在文件里搜索一句你认识的文字，例如 `Let’s talk about`。
5. 只修改标签之间的普通文字，不要删掉 `<...>` 标签。
6. 按 `Cmd + S` 保存。
7. 双击 `index.html` 查看效果。
8. 满意后，再继续改下一处。

最常见的两类修改就是：

- **改文字**：在 `index.html` 中搜索旧文字，替换成新文字。
- **换文件**：用新照片替换 `assets/mingyu-tian-portrait.jpg`、`assets/mingyu-tian-graduation.jpg` 或 `assets/mingyu-tian-orchestra.jpg`，或者用新 CV 替换 `assets/Mingyu_Tian_CV.pdf`，保持文件名不变。

---

## 4. 页面结构地图

页面从上到下依次是：

| 导航名称 | 页面中的位置 | 建议搜索的文字 | 栏目编号 |
| --- | --- | --- | --- |
| 首页 | 深色大图区域 | `hero-title` | 无 |
| About | 个人简介与教育经历 | `From GIS to the` | 01 |
| Research | 三个研究主题和方法工具 | `What I` | 02 |
| Publications | 论文列表 | `Peer-reviewed` | 03 |
| Talks | 会议报告 | `Talks &` | 04 |
| Teaching | 助教经历与学术服务 | `Teaching &` | 05 |
| Awards | 奖项与课外经历（Awards） | `Recognition &` | 06 |
| Contact | 联系方式 | `Let’s talk about` | 07 |

`index.html` 里每个栏目开头都有注释，例如：

```html
<!-- About -->
...
<!-- Research -->
...
<!-- Contact -->
```

这些注释是给你看的“路标”。它们不会显示在网页上，但可以帮你在文件中快速定位。

**不要依赖行号。** 行号会随着你的修改变化，用搜索文字定位更可靠。

---

## 5. HTML 最小知识

你只需要认识下面几种标签：

| 写法 | 作用 |
| --- | --- |
| `<h2>标题</h2>` | 二级标题 |
| `<h3>小标题</h3>` | 三级标题 |
| `<p>一段文字</p>` | 段落 |
| `<a href="网址">链接文字</a>` | 超链接 |
| `<strong>加重文字</strong>` | 加粗 |
| `<em>斜体文字</em>` | 强调 / 斜体 |
| `<!-- 注释 -->` | 给编辑者看的注释，不会显示 |
| `&amp;` | 显示 `&` 符号 |
| `&nbsp;` | 一个不换行的空格，少用 |

### 两条最重要的规则

1. **不要删除成对的标签。**  
   有 `<p>` 就要有 `</p>`，有 `<article>` 就要有 `</article>`，有 `<section>` 就要有 `</section>`。删除或漏掉一个结束标签，可能导致后面的版面整体错乱。

2. **普通文字可以直接写，代码中的引号要用英文直引号。**  
   例如 `<a href="https://example.com">` 里的双引号必须是 `"`，不能是 `“ ”`。可见文字里的中文引号、撇号没有问题。

如果你不确定某个标签是做什么用的，把它保留，只改可见文字。

---

## 6. 常改内容：首页

在 `index.html` 顶部搜索 `<!-- Hero` 可以找到首页区域。

### 6.1 首页名字

首页大标题在：

```html
<h1 id="hero-title">
  <span>Mingyu</span>
  <span class="name-last">Tian</span>
</h1>
```

如果只改名字，把 `Mingyu` 和 `Tian` 换成新名字即可。但注意：如果以后真的改名，最好全站搜索旧名字并同步修改以下位置：

- `<title>`（浏览器标签页标题）
- `<meta name="description">`（搜索摘要）
- JSON-LD 中的 `"name"`
- 页眉左上角的品牌名
- 首页大标题
- 页脚的名字
- 照片的 `alt` 描述
- 社交媒体预览文字

如果你只是微调介绍，不需要改这些地方。

### 6.2 身份说明

```html
<p class="hero-role">Ph.D. Candidate in Planetary Science</p>
```

改成你希望显示的身份，例如：

```html
<p class="hero-role">Ph.D. Candidate in Planetary Science</p>
```

不要把整行删除，只改标签之间的文字。

### 6.3 首页简介

```html
<p class="hero-lead">
  I study the Moon’s surface — its geology, water, and volatile
  history — through orbital spectroscopy and geological mapping.
</p>
```

这是一段完整的 HTML 段落。换行和缩进只是为了让代码好读，网页会把连续文字显示成一段。你可以直接替换里面的英文句子。

### 6.4 导师信息

```html
<p class="hero-supervision">
  Supervised by <strong>Prof. Guochun Zhao</strong> and
  <strong>Dr. Yuqi Qian</strong>
</p>
```

修改姓名时保留 `<strong>` 标签。

### 6.5 首页按钮

有两个按钮：

```html
<a class="btn btn--primary" href="#research">…</a>
<a class="btn btn--ghost" href="assets/Mingyu_Tian_CV.pdf" …>…</a>
```

- 第一个按钮跳到 Research 栏目；`href="#research"` 对应 Research 栏目的 `id="research"`。
- 第二个按钮打开 CV。
- 如果修改栏目 ID，记得同步修改这里的 `href`。
- 不要删除按钮里的 `<svg>...</svg>` 图标部分，除非你知道自己在做什么。

### 6.6 首页底部的小标签

```html
<ul class="hero-topics" aria-label="Research interests">
  <li>Lunar geology</li>
  <li>Lunar spectroscopy</li>
  <li>Icy moons</li>
</ul>
```

直接改三个 `<li>` 的内容即可。

### 6.7 照片说明

首页现在有两张并排照片，每张下方都有一句说明：

```html
<figcaption>2026 National Planetary Science Congress</figcaption>
<figcaption>Peking University graduation</figcaption>
```

如果照片换成别的场景，记得改对应的说明文字。

---

## 7. 常改内容：About 与教育经历

搜索 `<!-- About`。

### 7.1 标题与引言

```html
<h2 class="section-title" id="about-title">
  From GIS to the <br><em>lunar south pole.</em>
</h2>
```

`<br>` 是换行，`<em>` 是斜体强调部分。你可以只改文字，也可以保留这些标签。

### 7.2 个人简介正文

在 `<!-- About` 区域内，找到 `<div class="about-copy" data-reveal>`。里面有三段：

```html
<p class="about-lead">…</p>
<p>…</p>
<p>…</p>
```

- 第一段 `about-lead` 使用较大号字体，是醒目的导语。
- 后面两段是普通正文。
- 增加段落时，复制一整段 `<p>...</p>`，粘贴到下一段后面，再改内容。
- 删除段落时，整段连同 `<p>` 和 `</p>` 一起删除。

### 7.3 研究兴趣小标签

```html
<ul class="interest-list" aria-label="Research interests">
  <li>…</li>
  <li>…</li>
  <li>…</li>
</ul>
```

每个 `<li>` 是一个小标签。要增加，就复制一个 `<li>...</li>`；要删除，就整段删除。标签里的 SVG 图标可以不加，但最好保留现有图标结构。

### 7.4 教育经历

```html
<article class="edu-item">
  <p class="edu-date">2024 — Present</p>
  <h3 class="edu-degree">Ph.D. in Planetary Science</h3>
  <p class="edu-place">The University of Hong Kong</p>
  <p class="edu-note">Supervisors: Prof. Guochun Zhao and Dr. Yuqi Qian</p>
</article>
```

注意：

- `edu-date` 是时间。
- `edu-degree` 是学位。
- `edu-place` 是学校。
- `edu-note` 是补充说明。
- 如果要删除整个教育经历，要连 `<article class="edu-item">` 和对应的 `</article>` 一起删除。

---

## 8. 常改内容：Research

搜索 `<!-- Research`。

### 8.1 三张研究卡片

每张卡片是一个 `<article class="theme">`：

```html
<article class="theme" data-reveal>
  ...
  <h3>Lunar geology</h3>
  <p>……</p>
  <p class="theme-note">……</p>
</article>
```

- `<h3>` 是卡片名称。
- 第一个 `<p>` 是说明文字。
- `theme-note` 是底部的小字方向说明。
- 修改时不要动 `<svg ...>...</svg>` 图标。图标可以保留。
- 如果想增加一个研究主题，复制一整张 `<article>` 卡片，粘贴到现有卡片后面，再改三处文字。复制时从 `<article` 开始，到 `</article>` 结束。

### 8.2 方法工具列表

```html
<ul class="tool-list" aria-label="Methods and tools">
  <li>Geological mapping</li>
  <li>Spectral analysis</li>
  ...
</ul>
```

每个 `<li>` 是一个小标签。直接增删、改写。

---

## 9. 常改内容：Publications

搜索 `<!-- Publications`。

论文分成两个组：

- `First-author papers`
- `Co-authored papers`

每篇论文是一个 `<article class="pub" data-reveal>`。

### 9.1 修改已有论文

找到论文条目后，主要改这些文字：

```html
<span class="pub-year">2026</span>
<span class="tag tag--author">First author</span>
```

```html
<h4 class="pub-title">
  <a href="https://doi.org/10.xxxx/xxxxx" ...>论文标题</a>
</h4>
```

```html
<p class="pub-authors"><strong>Tian, M.</strong>, Yang, Y., Qian, Y., et al.</p>
<p class="pub-source">Journal of Geophysical Research: Planets, 131(4), e2025JE009582.</p>
```

- `pub-year`：年份。
- `tag--author` 或 `tag--coauthor`：作者身份。
- `pub-title`：标题和 DOI 链接。
- `<strong>Tian, M.</strong>`：在作者列表里突出显示你自己的名字，可以保留。
- `pub-source`：期刊、卷期、文章编号。

### 9.2 增加一篇一作论文

1. 复制第一篇一作论文的整个块：

   ```html
   <article class="pub" data-reveal>
     ...
   </article>
   ```

   从 `<article` 开始，到 `</article>` 结束，完整复制。

2. 粘贴到另一篇一作论文后面。
3. 修改年份、标题、作者、期刊、DOI。
4. 把标题链接和 `pub-link` 里的 DOI 都改成新 DOI。两处应该一致：

   ```html
   <a href="https://doi.org/10.xxxx/xxxxx" ...>
   ```

5. 把标题下方 `First-author papers` 右侧的数字从 `02` 改成实际篇数，例如 `03`。

### 9.3 增加一篇合作论文

复制第二组《Co-authored papers》中的任意一条 `article`，粘贴到合作论文列表末尾，再修改：

- 年份
- 标题
- 作者列表
- 期刊信息
- DOI
- 保持标签为 `tag--coauthor`，文字为 `Co-author`
- 更新《Co-authored papers》右侧的数字

### 9.4 DOI 怎么填

从出版社页面或论文页面找到 DOI，例如：

```text
10.1029/2025JE009582
```

在网站里写成：

```text
https://doi.org/10.1029/2025JE009582
```

这样读者点击后会被带到论文页面，不需要手动输入。

如果不确定 DOI 是否正确，把标题或 DOI 发给我，我可以帮你核对。

---

## 10. 常改内容：Talks

搜索 `<!-- Talks`。

每次报告是一个 `<article class="talk" data-reveal>`：

```html
<article class="talk" data-reveal>
  <div class="talk-side">
    <span class="talk-year">2026</span>
    <span class="tag tag--oral">Oral</span>
  </div>
  <div class="talk-main">
    <h3 class="talk-title">报告标题</h3>
    <p class="talk-event">
      AGU Fall Meeting
      <span aria-hidden="true">·</span>
      <span>San Francisco</span>
    </p>
  </div>
</article>
```

- `talk-year`：年份。
- `tag--oral`：口头报告；`tag--poster`：海报。
- `talk-title`：报告标题。
- `talk-event`：会议名称和地点。
- 如果是海报，还可保留下面这行：

  ```html
  <p class="talk-note">LPI Contributions 3090, 1252</p>
  ```

就复制一整条 `article` 即可，注意带上前后的 `<article>` 与 `</article>`。

---

## 11. 常改内容：Teaching 与 Service

搜索 `<!-- Teaching`。

### 11.1 助教课程

```html
<li class="course">
  <span class="course-code">EASC 1402</span>
  <span class="course-name">Principles of Geology</span>
  <span class="course-term">Fall 2024</span>
</li>
```

复制一行 `<li class="course">...</li>` 并修改三个字段即可。课程名称很长时页面会自动换行。

### 11.2 学术服务

在深色卡片中：

```html
<aside class="service-card" aria-label="Academic service" data-reveal>
  <p class="mini-label">Academic service</p>
  <div class="service-item">
    <p class="service-years">2025 &amp; 2026</p>
    <h3 class="service-title">…</h3>
    <p class="service-role">…</p>
  </div>
</aside>
```

注意 `<p class="service-years">2025 &amp; 2026</p>` 里 HTML 中的 `&` 要写成 `&amp;`。浏览器会显示成 `&`。

---

## 12. 常改内容：Awards 与 Beyond

搜索 `<!-- Recognition`。

### 12.1 奖项

```html
<article class="award">
  <span class="award-year">2022–2023</span>
  <h3 class="award-title">Peking University Merit Student</h3>
</article>
```

复制整条 `<article class="award">...</article>`，修改年份和奖项名称。

### 12.2 课外经历

搜索 `<!-- Recognition`，往下找到 `Beyond the lab` 区域。这里有四张卡片：

- Orchestra
- Sport climbing
- Scuba diving
- Youth Astronomy Society

每张卡片是一个 `<article class="beyond-item">`：

```html
<article class="beyond-item">
  <div class="beyond-icon">...</div>
  <div class="beyond-copy">
    <h3 class="beyond-title">Orchestra</h3>
    <p class="beyond-text">…</p>
  </div>
</article>
```

复制整条 `article`，用同样的结构增加新的内容；要删除就整条删除。图标可以保留原来的 SVG。

Orchestra 的照片位于 Awards 列表的右侧、卡片组的上方，文件是：

```text
assets/mingyu-tian-orchestra.jpg
```

换乐团照片时，保持这个文件名和 **3:2 横版** 比例即可。

---

## 13. 换照片

### 13.1 最容易的方法：保持文件名不变

首页有两张并排照片：

| 位置 | 文件名 | 内容 |
| --- | --- | --- |
| 左侧 | `assets/mingyu-tian-portrait.jpg` | 2026 年行星科学大会 |
| 右侧 | `assets/mingyu-tian-graduation.jpg` | 北京大学毕业照 |

换照片时，用新照片覆盖同名文件即可，不需要改 `index.html`。

### 13.2 照片尺寸

首页两张照片都是 **4:5 竖版**，建议使用：

- 会议照片：720 × 900 px，或更大的 4:5 图片
- 毕业照片：900 × 1125 px，或更大的 4:5 图片
- JPG 格式
- 文件大小尽量控制在 300–500 KB 以内

比例不是 4:5 时，页面会按 4:5 显示并自动裁切，可能会切到头部。换照片后一定要在桌面端和手机端预览。

在 macOS 的“预览”里可以裁剪照片：

1. 打开照片。
2. 选择 **Tools → Adjust Size** 可调整像素尺寸。
3. 使用裁剪工具拖出竖版范围。
4. 导出为 JPG。

### 13.3 如果还想改裁切位置

在 `styles.css` 中搜索：

```css
object-position: 50% 38%;
```

这条规则主要影响首页会议照片。

- 第一个百分比控制左右位置。
- 第二个百分比控制上下位置。
- 默认 `38%` 会稍微偏向照片上方，适合人像。

毕业照片已经预先裁剪成 4:5，通常不需要再调整位置。

如果换了照片后脸被切掉，可以尝试：

```css
object-position: 50% 30%;
```

或：

```css
object-position: 50% 45%;
```

不要同时改其他照片相关规则。

### 13.4 换照片后更新 alt 描述

首页两张照片当前的 alt 是：

```html
alt="Mingyu Tian presenting at the 2026 National Planetary Science Congress"
alt="Mingyu Tian in Peking University graduation regalia, holding a teddy bear in front of a red gate"
```

这句文字用于无障碍阅读，也用于图片加载失败时显示。换成新场景后，把活动、年份、动作改准确。

### 13.5 换 Orchestra 照片

Orchestra 照片位于 Recognition 区域的右侧（Awards 列表旁边），文件为：

```text
assets/mingyu-tian-orchestra.jpg
```

保持文件名不变覆盖即可。建议：

- 3:2 横版
- 1200 × 800 px 左右
- JPG 格式
- 文件大小控制在 500 KB 以内

如果要调整这张照片的裁切位置，在 `styles.css` 中搜索：

```css
object-position: 48% 44%;
```

第一个百分比控制左右，第二个控制上下。这张照片和首页两张照片的裁切规则是分开的。

### 13.6 想给其他栏目再加一张照片

以乐团照片为例，HTML 结构是：

```html
<figure class="beyond-photo" data-reveal>
  <img
    src="assets/mingyu-tian-orchestra.jpg"
    alt="Mingyu Tian playing violin with an orchestra"
    width="1200"
    height="800"
    loading="lazy"
    decoding="async">
  <figcaption>Orchestra performance.</figcaption>
</figure>
```

如果以后想在其他位置加照片：

1. 先把图片放进 `assets/`，文件名用英文小写和短横线，例如 `lab-fieldwork.jpg`。
2. 复制一个已有的 `<figure>...</figure>` 结构，粘贴到目标位置。
3. 修改 `src`、`alt`、`width`、`height` 和 `figcaption`。
4. 如果图片比例不同，还需要在 `styles.css` 中对应调整 `aspect-ratio` 或裁切方式。
5. 加完后在桌面端和手机端检查图片是否被压扁、裁切是否合理。

---

## 14. 换 CV

保持文件名不变的最简单方法：

```text
assets/Mingyu_Tian_CV.pdf
```

用新 PDF 覆盖旧文件即可。网站里有四个地方引用了这份 CV：

- 页眉右上角的 `CV` 按钮
- 首页 hero 的 `Download CV` 按钮
- Contact 区域的 `Download CV` 按钮
- Contact 卡片里的 `Download PDF`

如果保持文件名不变，不需要改任何 HTML。

如果改了文件名，需要全站搜索旧文件名并替换，例如：

```text
Mingyu_Tian_CV.pdf
```

把这些链接同步改成新文件名。

---

## 15. 改邮箱、ORCID 和链接

### 15.1 改邮箱

在 VS Code 中按 `Cmd + Shift + F`（搜索整个文件夹），搜索：

```text
mytian101@connect.hku.hk
```

邮箱在多个位置出现：页面可见文字、邮件链接、复制按钮的数据、结构化数据。最安全的方法是使用“全部替换”，把所有相同邮箱一起替换。

替换前确认你是在 `index.html` 里替换，而不是把邮箱误改到别的内容。

### 15.2 改 ORCID

搜索：

```text
0009-0003-3998-9725
```

它出现在：

- Publications 区域的 ORCID 链接
- Contact 卡片的 ORCID 信息
- Contact 卡片里的 ORCID 链接
- JSON-LD 结构化数据

全部替换即可。

### 15.3 加 Google Scholar 或其他链接

可以在 Contact 卡片的 `<dl class="contact-facts">` 里增加一组信息，例如：

```html
<div class="contact-fact">
  <dt>Google Scholar</dt>
  <dd>
    <a href="https://scholar.google.com/citations?user=你的ID" target="_blank" rel="noopener noreferrer">
      Profile
    </a>
  </dd>
</div>
```

把 `你的ID` 换成真实链接即可。不要在同一组里重复已有的 `ORCID`、`CV` 等字段。

---

## 16. 颜色、字体和整体样式

一般改文字不需要编辑 `styles.css`。如果你只想微调配色，可以先看文件最上面的变量区：

```css
:root {
  --ink: #0a1320;
  --paper: #f5f1e8;
  --paper-light: #fbf9f4;
  --gold: #c8a26a;
  --gold-deep: #80602f;
  --muted: #646c6b;
  --container: 1180px;
}
```

| 变量 | 含义 |
| --- | --- |
| `--ink` | 深色背景和深色正文 |
| `--paper` | 浅色背景 |
| `--paper-light` | 更亮的浅色背景 |
| `--gold` | 金色强调色 |
| `--gold-deep` | 浅色背景上的深金色文字 |
| `--muted` | 次要说明文字的颜色 |
| `--container` | 页面内容区最大宽度 |

改这些变量会影响全站。改完要检查：

- 深色背景上的文字是否仍然清楚；
- 浅色背景上的小字是否仍然可读；
- 金色强调色是否仍然能和背景区分。

当前网站已经做过一次无障碍对比度检查。换颜色后，如果小字变得不清晰，优先把深色背景上的文字调亮，把浅色背景上的文字调深。

`styles.css` 里还有字体设置：

```css
--font-serif: "Newsreader", ...;
--font-sans: "Manrope", ...;
```

一般不建议直接修改字体文件或 `@font-face` 代码。只改字体名称，而本地没有对应字体文件，页面会回退到系统字体，视觉效果会变化。

---

## 17. 添加一个新栏目

如果你以后想加一个 **News** 栏目，可以按以下步骤。

### 17.1 在导航中加链接

在 `index.html` 的 `<nav class="site-nav">` 里，找到：

```html
<a href="#recognition">Awards</a>
<a href="#contact">Contact</a>
```

在两者之间插入：

```html
<a href="#news">News</a>
```

### 17.2 在 `<main>` 中加一个 section

在 `<!-- Recognition` 板块结束之后、`<!-- Contact` 开始之前，插入：

```html
<!-- News ------------------------------------------------------------- -->
<section class="section section--paper" id="news" aria-labelledby="news-title">
  <div class="container">
    <header class="section-head" data-reveal>
      <p class="kicker">
        <span class="kicker-num">07</span>
        <span>News</span>
      </p>
      <div class="section-head-grid">
        <h2 class="section-title" id="news-title">
          News &amp; <em>updates.</em>
        </h2>
        <p class="section-lead">
          Recent updates on research, presentations, and academic life.
        </p>
      </div>
    </header>

    <div class="about-copy" data-reveal>
      <p class="about-lead">2027 — A new update goes here.</p>
      <p>Add a short paragraph here.</p>
    </div>
  </div>
</section>
```

注意：

- `id="news"` 必须与导航里的 `href="#news"` 对应。
- `id="news-title"` 必须与 `aria-labelledby="news-title"` 对应。
- 栏目编号 `07` 现在被 News 使用，后面的 Contact 要从 `07` 改成 `08`。`index.html` 中 Contact 的 kicker 是：

  ```html
  <span class="kicker-num">07</span>
  ```

  改成：

  ```html
  <span class="kicker-num">08</span>
  ```

- 新 section 的 `section--light` / `section--paper` 决定背景色。让它跟上一个栏目交替，视觉节奏会更好。
- `data-reveal` 会让这个板块在滚动时淡入。

### 17.3 关于自动高亮导航

`script.js` 会自动监听页面里的 `section[id]`，并找到对应的导航链接。只要：

1. 导航链接的 `href` 是 `#news`；
2. 新 section 的 `id` 是 `news`；

导航高亮就会自动工作，不需要改 JS。

### 17.4 如果只是想加一条动态，不想加新栏目

最简单的方式是把它放进 Contact 上方的 Recognition 区域，或者直接加在 About 的正文里，不需要新增 HTML 结构。

---

## 18. 删除内容或栏目

### 18.1 删除普通段落

整段删除 `<p>...</p>` 即可。

### 18.2 删除论文、报告、奖项、课程

找到该条目的起止标签：

- 论文：`<article class="pub" ...>` 到 `</article>`
- 报告：`<article class="talk" ...>` 到 `</article>`
- 奖项：`<article class="award">` 到 `</article>`
- 课程：`<li class="course">` 到 `</li>`

**完整删除**，不要只删中间文字。

### 18.3 删除整个栏目

以删除 Research 为例：

1. 删除从 `<!-- Research` 开始，到对应 `</section>` 结束的整块内容。
2. 删除导航中的：

   ```html
   <a href="#research">Research</a>
   ```

3. 检查首页 hero 中是否有按钮指向它：

   ```html
   <a class="btn btn--primary" href="#research">
   ```

   如果有，改成指向其他栏目，例如 `#publications`，或者删掉该按钮。
4. 如果删除栏目导致编号不连续，可以按需调整后面的 `kicker-num`。编号只是展示，不会影响功能。

### 18.4 删除链接

删掉整个 `<a ...>...</a>`。如果只是删掉 `<a>` 标签而留下文字，文字会变成普通文本，通常也可以接受。

---

## 19. 改网站标题和搜索描述

在 `index.html` 的 `<head>` 部分：

```html
<title>Mingyu Tian — Planetary Science</title>
```

这是浏览器标签页标题，也是搜索结果中的主标题。

```html
<meta name="description"
      content="Mingyu Tian is a Ph.D. candidate in Planetary Science at The University of Hong Kong, studying lunar geology, surface volatiles, and icy moons.">
```

这是搜索引擎结果里的摘要。建议 150–160 个字符以内，内容准确，不要堆关键词。

`<!-- og:title -->` 和 `<!-- og:description -->` 是社交平台分享卡片用的标题和摘要。改了网站定位后，也可以顺手更新。

如果你换了名字，或者网站已经不在香港，请同步修改 `Contact` 中的 `Location`、`Affiliation` 以及页脚信息。

---

## 20. 发布上线

这个网站不需要构建，直接上传即可。**`index.html` 必须位于网站根目录**，不能还包在一层额外文件夹里。

### 20.1 发布到 GitHub Pages

适合想保留版本记录、以后用 Git 管理的人。

1. 注册 GitHub 账号。
2. 新建一个 Repository，例如 `mingyu-academic-site`，设为 Public。
3. 在仓库页面选择 **Add file → Upload files**。
4. 把 `mingyu-academic-site` 文件夹里的所有内容（不是文件夹本身）拖进去：
   - `index.html`
   - `styles.css`
   - `script.js`
   - `assets/`
   - `README.md` 等
5. 点击 Commit changes。
6. 进入 **Settings → Pages**。
7. 在 Build and deployment 中：
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
8. 点击 Save，等待 1–3 分钟。
9. 页面会给出类似 `https://username.github.io/mingyu-academic-site/` 的地址。

### 20.2 发布到 Netlify

适合不想用命令行的人：

1. 打开 <https://app.netlify.com/drop>。
2. 把整个 `mingyu-academic-site` 文件夹拖进去。
3. 等待上传完成。
4. 得到一个临时网址。注册登录后可以改成固定网址。

### 20.3 发布到 Cloudflare Pages

适合想要更快全球访问和自定义域名的人：

1. 注册 Cloudflare 账号。
2. 选择 Pages → Create a project。
3. 连接 GitHub 仓库，或直接上传文件夹。
4. Build command 留空，Output directory 保持默认。
5. 部署。

### 20.4 上线后的检查

- 打开线上地址，确认首页、照片、CV 下载都能访问。
- 点一次 Publications 的 DOI，确认能跳转。
- 用手机打开一次，确认没有横向滚动条。
- 确认浏览器标签页标题不是 `Mingyu Tian — Planetary Science` 以外的旧标题。
- 如果刚更改过，CDN 缓存可能还需要等几分钟。

---

## 21. 常见问题排查

| 问题 | 可能原因 | 解决方法 |
| --- | --- | --- |
| 改了文字但页面没变化 | 没保存、改错文件或被缓存 | 在编辑器确认已保存；浏览器按 `Cmd + Shift + R`；检查是否改的是另一个副本 |
| 页面变成空白 | 误删了标签或把 `<section>` 删不完整 | 用备份恢复；检查最近编辑处是否成对闭合 |
| 页面只剩文字，没有排版 | `styles.css` 没被加载 | 确认 `styles.css` 和 `index.html` 在同一层；不要重命名它 |
| 照片不显示 | 文件名或路径不一致 | 确认文件仍是 `assets/mingyu-tian-portrait.jpg` 或 `assets/mingyu-tian-graduation.jpg`；检查大小写 |
| CV 下载打不开 | 文件名或路径改变 | 确认 `assets/Mingyu_Tian_CV.pdf` 存在；搜索所有 CV 链接 |
| 手机菜单打不开 | `script.js` 被误删或报错 | 确认 `script.js` 还在；恢复备份；检查文件名大小写 |
| 字体变成别的样子 | `assets/fonts/` 丢失 | 恢复字体文件；不要只复制 `index.html` |
| 手机上出现横向滚动 | 新增文字太长或加了大图 | 换行长标题；缩小图片；在手机宽度检查 |
| 导航高亮不工作 | section 的 `id` 与导航 `href` 不一致 | 例如导航是 `#news`，section 就必须是 `id="news"` |
| 复制邮箱按钮无反应 | 浏览器安全设置、剪贴板权限 | 可以直接点击邮箱地址发邮件；换 Chrome/Safari 再试 |
| 小编号不连续 | 增删栏目后没有改序号 | 修改 `kicker-num`；编号只影响展示 |
| 页面出现很大的空白 | 可能多删了一个 `</div>` 或少删了内容 | 恢复备份，从最近修改处逐段检查 |
| 更新后线上仍是旧版 | 部署还没完成 | 等几分钟；刷新；查看部署平台是否构建成功 |

### 如果改乱了

不要慌，先不要继续改。用备份覆盖回来，或者把最近改动的文件与备份做对比。

如果使用 VS Code，可以按 `Cmd + Z` 撤销。关闭编辑器前，如果编辑器提示未保存，选择取消，先判断是否需要保存。

---

## 22. 编辑完成前的检查清单

每次修改后，在桌面端和手机端各看一遍：

- [ ] 没有文字被截断、重叠或溢出
- [ ] 照片没有被裁到脸
- [ ] 照片下方说明文字仍然正确
- [ ] 所有新增链接都能打开
- [ ] DOI 链接指向正确论文
- [ ] CV 链接可以下载
- [ ] 邮箱和 ORCID 没有写错
- [ ] 导航名称与新栏目内容一致
- [ ] 栏目编号连续
- [ ] 手机上菜单可以打开、可以关闭
- [ ] 页眉、页面底部没有旧的姓名、职称或日期
- [ ] 如果修改了名字或单位，搜索旧文字并确认没有遗漏

---

## 23. 备份与恢复

### 备份

建议在每次大改前：

1. 复制整个 `mingyu-academic-site` 文件夹。
2. 命名为 `mingyu-academic-site-backup-2026-12-18`。
3. 保留至少一个最近可用版本。

如果使用 GitHub，Git 本身会保留历史版本，可以不用手动复制很多份。

### 恢复

把备份文件夹里的对应文件复制回当前文件夹：

- 只恢复了 `index.html`：检查内容是否是最新版本；
- 恢复了 CSS：确认样式和栏目结构匹配；
- 恢复了整个文件夹：最简单，但会丢失此后的所有本机修改。

恢复后打开 `index.html`，按 `Cmd + Shift + R` 刷新确认。

---

## 最后

如果你只记住三件事：

1. **改文字：** 用 VS Code 打开 `index.html`，搜索旧文字，修改标签之间的内容。
2. **换文件：** 照片、CV 保持原文件名，直接覆盖 `assets/` 里的文件。
3. **别删标签：** 增删内容时，复制或删除完整的标签块。

复杂改动（例如重新设计首页、增加双语版本、接入 Google Scholar、修改导航结构）建议先在备份文件夹里试，确认效果后再替换正式文件。
