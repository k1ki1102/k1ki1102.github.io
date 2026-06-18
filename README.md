# k1ki 个人博客

这是一个使用 React + Vite + TypeScript + Tailwind CSS 创建的个人博客网站，主要记录 Java 后端学习笔记、项目实践、技术复盘和成长思考。项目与作品集展示是个人博客的一部分，而不是整个站点的唯一定位。

## 功能

- 首页：个人介绍、博客入口、项目入口
- 关于我：教育背景、技术栈、学习方向、成长目标
- 博客：本地静态 Markdown 内容，支持文章列表、标签筛选和详情页
- 项目：作为博客的一部分，重点展示“校园论坛社区系统”
- 联系：邮箱、GitHub、个人主页链接

## 技术栈

- React
- Vite
- TypeScript
- React Router
- Tailwind CSS
- React Markdown
- Lucide React

## 本地运行

```bash
npm install
npm run dev
```

默认开发地址：

```text
http://localhost:5173/
```

## 构建

```bash
npm run build
```

构建产物会生成在 `dist/` 目录。

## 预览构建产物

```bash
npm run preview
```

## 部署到 Vercel

1. 将项目推送到 GitHub。
2. 在 Vercel 中导入该仓库。
3. Framework Preset 选择 `Vite`。
4. Build Command 使用 `npm run build`。
5. Output Directory 使用 `dist`。

## 部署到 GitHub Pages

当前项目使用 `HashRouter`，并且 Vite `base` 设置为 `./`。站点通过 GitHub Pages 发布，并绑定自定义域名 `k1ki.xyz`。

常见流程：

```bash
npm install
npm run build
```

然后将 `dist/` 目录发布到 GitHub Pages。可以选择：

- 使用 GitHub Actions 自动发布 `dist/`
- 使用 `gh-pages` 分支发布
- 使用 Pages 的静态产物上传能力

## 后续维护

- 修改个人信息：`src/data/profile.ts`
- 修改项目内容：`src/data/projects.ts`
- 修改博客文章：`src/data/posts.ts`
- 修改页面组件：`src/pages/`
- 修改通用组件：`src/components/`
