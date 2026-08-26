# A4 技术简历

项目采用 HTML/CSS 制作，包含固定两页 A4 的原始模板与个人简历：

- `index.html`：原始技术简历模板
- `resume.html`：吴蔚然的个人简历
- `styles.css`：两份简历共用的样式
- `assets/`：简历使用的图标与品牌图片

## 安装

```powershell
npm install
npx playwright install chromium
```

## 本地预览

默认打开个人简历：

```powershell
npm run preview
```

预览原始模板：

```powershell
npm run preview:template
```

## 生产构建

```powershell
npm run build
```

构建产物位于 `dist/`，其中 `dist/index.html` 为原始模板，`dist/resume.html` 为个人简历。

## 导出 PDF

导出原始模板：

```powershell
npm run pdf
```

输出文件默认为 `resume-template.pdf`。

导出个人简历并指定输出文件名：

```powershell
npm run pdf -- resume.html weiran-resume.pdf
```

PDF 为生成物，已由 `.gitignore` 排除。姓名和联系方式位于对应 HTML 顶部，可直接替换。

## 修改内容

- 每一页使用 `<section class="page">`，第二页的紧凑排版额外添加 `dense`。
- 章节标题使用 `<h2 class="section-heading">标题文字</h2>`，会自动生成蓝色标题与下划线；需要稍小字号时添加 `section-heading--sm`。
- 经历使用 `<article class="experience">`，项目名称使用 `<h3 class="project-title">`。
- Banner 使用 `<div class="company-bar theme-1">`；复制后按需选择或扩展 `theme-1` 至 `theme-4`，无需使用公司名称作为 CSS 类。
- 一级列表添加 `class="primary-list"`；其圆点由 CSS 绘制，但仍保留 `<ul>/<li>` 列表语义。
- 二级列表使用普通 `<ul>`，自动显示原生空心圆；`compact` 仅用于缩小条目间距。
- 重点内容使用 `<strong>`，命令、文件名和标识符使用 `<code>`。
- 分隔符使用 `<span class="separator">|</span>`，保持 ASCII 字符和中文字体。
- 身份行添加 `emphasis` 可加粗，移除后恢复常规字重。
- GitHub 与教育图标位于 `assets/`，替换同名 SVG 不影响布局。

页面采用固定 A4 高度。内容超过页面时，网页预览右下角会显示红色提示；应删减内容、移动到下一页或调整 `dense`，避免 PDF 裁切。