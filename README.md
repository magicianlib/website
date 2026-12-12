# Journal

个人技术知识站 [ituknown.org](https://ituknown.org) 的源码，收录个人技术笔记与博客文章，涵盖 FFmpeg、操作系统、Java 生态、数据库、编程语言与常用工具等板块。

## 技术栈

- [Docusaurus](https://docusaurus.io/) v3（preset-classic）+ MDX
- KaTeX 数学公式、Mermaid 图表、本地静态搜索（docusaurus-plugin-search-local）
- 构建产物为纯静态文件，可托管在任意静态服务

## 常用命令

```bash
pnpm install   # 安装依赖
pnpm start     # 本地开发, 改动热更新
pnpm build     # 产出静态站点到 build/
pnpm serve     # 本地预览 build 产物
pnpm clear     # 清理 Docusaurus 缓存 (构建异常时先跑这个)
```
