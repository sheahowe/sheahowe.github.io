# M2002 的博客

一个用 [Astro](https://astro.build) 搭建的个人博客。文章用 Markdown 书写，构建后是纯静态文件，不需要数据库，也不依赖任何外部服务。现在既可以在本地运行，也已经通过 GitHub Actions 自动发布到了 [sheahowe.github.io](https://sheahowe.github.io/)。

![首页预览](docs/home-preview.png)

## 这一版有什么

- 首页：手写 WebGL 粒子「写」字，鼠标或触摸可以轻轻转动；进入视口才加载动画。
- 视觉：动态杂志式首页、跑马灯、Bento 网格、Now 卡片和终端风格的搜索入口。
- 站内命令面板：按 `⌘K` 或 `Ctrl+K` 打开，搜索文章、主题、页面，支持键盘上下选择与回车打开。
- 内容体系：主题花园、现在（Now）、相关文章、RSS、站点地图、自定义 404。
- 文章阅读：阅读进度条、代码块一键复制，以及从首页/归档标题进入文章的视图转场。
- 深浅色主题、完整移动端适配；系统开启「减少动态效果」或浏览器不支持 WebGL 时，会自动使用静态字形和普通页面跳动。

## 现在就能看

**线上地址：** <https://sheahowe.github.io/>

依赖已经安装好。如果换了电脑或删除了 `node_modules`，先在项目目录里执行：

```bash
npm install
```

然后启动本地开发服务器：

```bash
npm run dev
```

打开终端里显示的地址（默认是 <http://localhost:4321/>）。

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地开发，保存文件后页面会自动刷新 |
| `npm run build` | 生成静态网站到 `dist/` |
| `npm run preview` | 预览构建后的网站 |
| `npm run check` | 检查 TypeScript 与 Astro 模板 |

> 需要 Node.js 22.23.4 或更高版本（当前项目在 Node 24 上验证）。

## 写一篇新文章

在 `src/content/posts/` 里新建一个 `.md` 文件，例如 `my-first-post.md`：

```md
---
title: 我的第一篇文章
description: 用一两句话概括这篇文章，它会出现在首页卡片和文章开头。
pubDate: 2026-12-20
tags:
  - 随笔
---

正文从这里开始。支持标题、列表、引用、链接和代码块等 Markdown 语法。
```

文件名会成为网址的一部分：上面的文章会发布在 `/posts/my-first-post/`，所以建议用简短的英文单词。

### 可以填写的信息

| 字段 | 是否必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题 |
| `description` | 是 | 摘要，用于卡片、页面描述和 RSS |
| `pubDate` | 是 | 发布日期，格式如 `2026-12-20` |
| `updatedDate` | 否 | 最后更新日期 |
| `tags` | 否 | 标签列表；标签页和文章页会自动生成 |
| `cover` | 否 | 封面图片地址，例如 `/covers/hello-blog.svg` |
| `coverAlt` | 否 | 封面的替代文字 |
| `featured` | 否 | 设为 `true` 后成为首页精选文章 |
| `draft` | 否 | 设为 `true` 后暂时不发布 |

不填 `cover` 也没关系，页面会自动生成一张带标题首字的默认封面。修改或删除草稿不会影响已发布的文章。

## 改成你自己的博客

1. **改名字**：打开 `src/consts.ts`，把 `name` 改成你的名字或昵称。站点标题、页头、页脚和关于页里的名字会自动跟着更新。
2. **改文案**：首页的标题与介绍在 `src/pages/index.astro`，关于页在 `src/pages/about.astro`，`现在` 页在 `src/pages/now.astro`。
3. **换图片**：封面 SVG 在 `public/covers/`，站点社交分享图在 `public/social-card.png`，图标在 `public/favicon.svg`。
4. **换主题色**：基础颜色与字体在 `src/styles/global.css` 顶部；电光蓝信号色和命令面板的细节在 `src/styles/v2.css`；首页专属配色在 `src/styles/home.css`。
5. **换首页内容**：Now 卡片、终端卡片和主题卡片都在 `src/pages/index.astro` 的 Bento 网格里。

目前的三篇文章、关于页文字、Now 页面和首页卡片文案都是示例内容，可以直接改，也可以删掉后换成自己的故事。

> 如果改了站名，`public/social-card.svg`（以及生成出来的 `.png`）里仍然是演示用的“M2002”。分享卡片可以在改完名字后重新生成，或者先继续使用。

## 发布到 GitHub Pages

博客的 GitHub 仓库是 [sheahowe/sheahowe.github.io](https://github.com/sheahowe/sheahowe.github.io)。`main` 分支每次收到推送后，[GitHub Actions](.github/workflows/deploy.yml) 会自动构建并发布到 <https://sheahowe.github.io/>。

- 查看部署进度：仓库的 Actions 页面
- 手动重新部署：Actions → Deploy to GitHub Pages → Run workflow
- 本地构建：`npm run build`，结果在 `dist/`

### 以后买域名时

1. 打开 `astro.config.mjs`，把 `site` 改成最终地址，例如 `https://example.com`。
2. 在 GitHub 仓库的 Settings → Pages → Custom domain 填入域名，并在域名服务商处添加 GitHub Pages 需要的 DNS 记录。
3. 提交并推送；工作流会按新地址重新构建，HTTPS 证书由 GitHub Pages 自动签发。

RSS 地址是 <https://sheahowe.github.io/rss.xml>；站点地图位于 <https://sheahowe.github.io/sitemap-index.xml>，`robots.txt` 也指向它。

## 项目结构

```text
.
├── .github/workflows/deploy.yml  # GitHub Pages 自动部署
├── docs/home-preview.png    # README 中的首页截图
├── public/                  # 原样复制到网站根目录的静态资源
│   ├── covers/              # 示例封面
│   ├── favicon.svg
│   ├── social-card.png      # 社交分享图
│   ├── apple-touch-icon.png
│   └── robots.txt
├── src/
│   ├── components/          # 页头、页脚、文章卡片、命令面板、WebGL 主视觉等
│   ├── content/posts/       # 所有 Markdown 文章
│   ├── layouts/BaseLayout.astro
│   ├── lib/posts.ts         # 文章排序、日期、阅读时间等工具
│   ├── pages/               # 首页、文章、主题花园、现在、关于、RSS、404、搜索索引
│   ├── styles/              # global.css、v2.css、home.css、now.css
│   ├── consts.ts            # 站点名称与简介
│   └── content.config.ts    # 文章字段校验
├── astro.config.mjs
└── package.json
```

## 常见问题

- **修改后页面没有刷新？** 确认 `npm run dev` 仍在运行；生产构建用 `npm run build`，构建结果不会自动更新。
- **推送后线上没有更新？** 到 GitHub 仓库的 Actions 页面查看部署进度；只有工作流成功后网站才会更新。
- **启动时出现 `astro` 目录权限错误？** 可以临时运行 `ASTRO_TELEMETRY_DISABLED=1 npm run dev` 跳过遥测。
- **安装依赖时报 npm 缓存权限错误？** 可以运行 `npm install --cache .npm-cache`，它会使用项目内的临时缓存目录。
- **想换掉示例封面？** 在文章开头的 frontmatter 里把 `cover` 指向新图片即可，图片放在 `public/` 下并用 `/xxx.png` 这样的路径引用。
- **为什么首页的「写」字没有在动？** 浏览器不支持 WebGL，或系统开启了「减少动态效果」时，会显示静态版本；也可以试试在首页移动鼠标或触摸那块黑色舞台。
