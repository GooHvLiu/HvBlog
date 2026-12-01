# HvBlog

[![检查与构建](https://github.com/GooHvLiu/HvBlog/actions/workflows/ci.yml/badge.svg)](https://github.com/GooHvLiu/HvBlog/actions/workflows/ci.yml)[![License](https://img.shields.io/badge/license-MIT-5eead4?style=flat-square)](./LICENSE)[![Vue](https://img.shields.io/badge/Vue-3-5eead4?style=flat-square&logo=vue.js&logoColor=white)](https://vuejs.org/)[![Vite](https://img.shields.io/badge/Vite-8-5eead4?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)[![TypeScript](https://img.shields.io/badge/TypeScript-6-5eead4?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

个人简介与技术项目展示站，`Vue 3 + Vite` 实现。内容写在 `Markdown` 里，构建期生成索引并预渲染为静态页面，正文为简体中文，支持两套强调色切换与离线访问。

![首页](docs/images/home.jpg)

版式与交互参考 [`Brittany Chiang v4`](https://github.com/bchiang7/v4)，用 `Vue` 重写并改成中文内容站点。署名与授权说明见 [`NOTICE.md`](./NOTICE.md)。

## 基本特性

- 首页依次是简介、工作经历、作品精选、作品列表、代码精选、代码列表与联系方式；作品与代码各带独立归档页。
- 内容源为 `content/` 下的 Markdown，构建时生成 `src/content/home.json`，页面路径在构建期预渲染。
- 文案全部走词条，语言与主题都由配置驱动，加语言或加主题不需要改页面。
- 导航右侧可在松石青与琥珀橙之间切换，选择记在 `localStorage`，刷新后保持。
- 每页输出 title、description、canonical、Open Graph 图片与 JSON-LD；构建期生成 `sitemap.xml` 与 `robots.txt`。
- PWA 清单与 Service Worker，访问过的页面断网后仍能打开。
- 静态资源通过 `public/_headers` 设置长缓存，HTML 保持短缓存；`404.html` 兜底。

## 环境要求

- `Node.js` ≥ `20.19`，建议 `22`。
- `npm` ≥ `10`。
- `Windows`、`macOS` 与 `Linux` 均可。

## 快速开始

```bash
npm install
cp .env.example .env    # Windows 用 copy .env.example .env
npm run dev
```

开发地址为 `http://localhost:5173/`。`npm run dev` 会先同步内容索引再启动 Vite，改完 `content/` 下的 Markdown 刷新即可看到结果。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

## 目录结构

```text
content/                 Markdown 源内容
  works/                 作品
    featured/            首页作品精选，一项一个目录
    projects/            作品列表与作品归档条目
  code/                  代码
    featured/            首页代码精选，一项一个目录
    projects/            代码列表与代码归档条目
  jobs/                  工作经历，一项一个目录
scripts/
  content/build.mjs      生成内容索引与封面图片变体
  seo/build.mjs          生成 sitemap 与 robots
  pwa/icons.mjs          从 SVG 生成 PWA 图标
  pwa/offline-check.mjs  断网回访检查
  images/optimize.mjs    生成头像的 AVIF / WebP
  visual/check.mjs       三档视口截图与横向溢出检查
src/
  assets/                样式、主题令牌、字体与头像
  components/            导航、页脚、首页区块、归档表格与图标
  composables/           路由语言、主题、SEO、滚动显现
  config/                站点、语言、主题、i18n 与运行时配置
  content/               构建生成的内容索引，不手工修改
  layouts/               页面外壳
  locales/               词条，按语言 ID 命名
  pages/                 首页、归档与 404
  router/                路由表
  sw.ts                  Service Worker 入口
public/                  图标、favicon 与构建生成的图片（生成目录不进仓库）
docs/                    替换指南与 README 截图
dist/                    构建产物
```

## 站点内容

- `content/works/featured/<slug>/index.md`：作品精选，`title`、`cover` 必填，`order` 控制首页顺序，可选 `date`、`external`、`cta`、`github`、`tech`。
- `content/works/projects/*.md`：作品列表与作品归档，`date`、`title` 必填，`showInProjects: false` 只进入归档页。
- `content/code/featured/<slug>/index.md`：代码精选，字段与作品精选一致。
- `content/code/projects/*.md`：代码列表与代码归档，字段与作品列表一致。
- `content/jobs/<slug>/index.md`：`date`、`title`、`company`、`range`、`url` 必填。

`src/content/home.json` 由脚本生成，不要直接编辑。字段细节与替换步骤见 [`docs/替换指南.md`](./docs/替换指南.md)。

![归档页](docs/images/archive.jpg)

## 主题语言

主题清单在 `src/config/theme.ts`，色值在 `src/assets/styles/themes.scss`。两套主题共用 `tokens.scss` 的底色与字号，只覆盖 `--green` 与 `--green-tint`。

语言清单只有一份：`src/config/locales.json`，当前为 `zh-CN`。词条在 `src/locales/zh-CN.ts`，路由、SEO 与 PWA 清单读同一份配置。

## 基本数据

- 站点名、描述、域名与仓库地址集中在 `src/config/site.ts`，环境变量可以覆盖。
- 页面级 meta 由 `src/composables/useAppSeo.ts` 统一注入。
- `scripts/seo/build.mjs` 生成 `sitemap.xml` 与 `robots.txt`，地址取自 `VITE_SITE_URL`。
- `PWA` 图标由 `npm run icons:build` 从 `public/icons/icon.svg` 生成，尺寸为 `192、512、maskable 512` 与 `Apple 180`。
- `Service Worker` 使用 `injectManifest`，预缓存页面、字体与图片，离线导航回退到预渲染首页。

## 项目检查

```bash
npm run format:check   # Prettier
npm run check          # ESLint、Stylelint、vue-tsc
npm run build          # 内容生成、预渲染、404、SEO 与 PWA
npm run visual:check   # 需先启动 preview，输出三档视口截图
npm run pwa:offline    # 需先启动 preview，断网重载归档页
npm run smoke:check    # 需先启动 preview，检查关键路由
```

`visual:check` 默认读取 `http://localhost:4173` 与本机 Chrome，其他环境可以传入：

```bash
PREVIEW_URL=http://localhost:4173 CHROME_PATH=/path/to/chrome-or-edge npm run visual:check
```

首页与归档页 × 三档视口的截图连同 `report.json` 写在 `docs/visual/`，该目录被忽略，看完即弃。`README` 顶部的截图取自这里。

## 项目部署

`npm run build` 产出 `dist/`。本项目按 Cloudflare Workers 的静态资源方式部署：根目录 `wrangler.jsonc` 指定 `dist` 为资源目录，未命中地址回退到 `404.html`。

Cloudflare Workers Builds 设置：

- 构建命令：`npm run build`
- 部署命令：`npx wrangler deploy`
- 构建变量：`VITE_SITE_URL` 设为正式域名；`VITE_CONTACT_EMAIL` 填联系邮箱；部署在子路径时同时设置 `VITE_BASE_PATH`。

`canonical`、`OG` 与 `sitemap` 都依赖 `VITE_SITE_URL`，上线前必须配置。其余环境变量见 `.env.example`。

本地确认构建与部署配置：

```bash
npm run build
npx wrangler deploy --dry-run
```

缓存与安全响应头以 `public/_headers` 随仓库维护，Cloudflare Workers 会读取该文件；HSTS 在 Cloudflare 面板开启。

## 项目字体

- 西文使用 `Inter`，等宽使用 `JetBrains Mono`，均在 `src/assets/fonts/` 下自托管，只取 `latin` 子集的 `400/500/600` 与斜体。
- 两者都以 `SIL Open Font License 1.1` 发布，可随仓库分发与商用，授权原文在同目录的 `OFL.txt`。
- 中文回退到苹方或微软雅黑，字号与行高由 `tokens.scss` 控制。

## 项目贡献

提 `Issue` 或 `PR` 前先看 [CONTRIBUTING.md](./CONTRIBUTING.md)。提交前跑一遍 `format:check`、`check` 与 `build`，`CI` 也会重复这三步。

## 项目许可

代码与构建脚本以 `MIT` 发布，版权行见 [LICENSE](./LICENSE)。

`content/` 与 `public/files/` 里的设备照片、渲染图与截图只用于展示本人经历，**不构成授权**，也不在 MIT 条款覆盖范围内，复用前请自行联系权利人。完整说明见 [NOTICE.md](./NOTICE.md)。
