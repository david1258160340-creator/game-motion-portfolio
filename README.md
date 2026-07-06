# Personal Portfolio Starter

一个面向游戏开发者、AE 动效制作者、MG 动画创作者的暗色作品集基础版本。

## 运行

```bash
npm.cmd install
npm.cmd run dev
```

本地预览地址默认是 `http://127.0.0.1:5173/`。

## 替换内容

- 个人信息、项目分组、项目卡片和能力卡片都在 `src/main.jsx` 顶部的数据区。
- Hero 已经预留视频背景：把你的视频放到 `public/assets/hero-loop.mp4` 即可自动播放。
- 当前项目图片先用程序化视觉占位，后续可以把真实图片放进 `public/assets/`，再把项目里的 `image` 改成图片地址。

## 构建

```bash
npm.cmd run build
```

## 发布到公网

这个项目是 React + Vite 静态网站，构建产物在 `dist/`。

推荐方式：

1. 上传到 Vercel、Netlify、Cloudflare Pages 这类静态网站托管平台。
2. 构建命令填写：`npm.cmd run build`
3. 输出目录填写：`dist`

如果平台使用 Linux 构建环境，可以把构建命令改成：

```bash
npm run build
```

发布成功后，平台会给你一个公网网址，其他用户就可以直接访问。
