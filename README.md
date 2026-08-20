# A4 技术简历模板

模板采用 HTML/CSS 制作，内容按参考图片组织为固定两页 A4。

## 使用

```powershell
npm install
npx playwright install chromium
npm run preview
```

浏览器访问终端显示的地址进行预览。导出 PDF：

```powershell
npm run pdf
```

输出文件为 `resume-template.pdf`。姓名和被参考图遮挡的联系方式位于 `index.html` 顶部，可直接替换。

也可以指定输出文件名，避免已打开的 PDF 被 Windows 锁定：

```powershell
npm run pdf -- resume-latest.pdf
```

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