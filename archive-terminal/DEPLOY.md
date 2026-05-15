# ARCHIVE TERMINAL — Deployment Guide

## 本地运行

```bash
# 开发模式
cd archive-terminal
npm install
npm run dev
# 打开 http://localhost:3000

# 生产构建
npm run build
# 静态文件输出在 out/ 目录

# 本地预览静态构建
npx serve out/
```

## 静态部署

`out/` 目录包含完整的静态网站，可直接部署到任意静态托管服务。

### Vercel
```bash
# 直接部署 out/ 目录
npx vercel out/ --prod
```

### Netlify
```bash
# 拖拽 out/ 文件夹到 Netlify Drop
# 或使用 CLI
npx netlify-cli deploy --prod --dir=out
```

### Cloudflare Pages
```bash
npx wrangler pages deploy out/
```

### GitHub Pages
```bash
# 将 out/ 内容推送到 gh-pages 分支
```

### 任意静态服务器
将 `out/` 目录中的所有文件上传到任意 Web 服务器即可。

## 项目结构

```
archive-terminal/
  src/
    data/documents.json      # 唯一数据源（分类排序文档.json的副本）
    lib/data.ts              # 数据访问层（全文索引、搜索、关联）
    lib/slug.ts              # URL安全编码
    types/index.ts           # TypeScript类型定义 + 视觉配置
    components/              # React组件
      layout/                # 布局组件（导航、顶栏、背景特效）
      pages/                 # 页面客户端组件
    app/                     # Next.js App Router页面
      page.tsx               # 首页
      database/page.tsx      # 数据库总览
      search/page.tsx        # 高级搜索
      timeline/page.tsx      # 全局时间线
      events/page.tsx        # 事件索引
      events/[event]/page.tsx  # 事件详情
      entities/page.tsx      # 实体索引
      entities/[entity]/page.tsx # 实体详情
      index/page.tsx         # 世界观索引
      category/[category]/page.tsx # 分类浏览
      document/[id]/page.tsx  # 文档阅读
  out/                       # 构建产物（326个静态页面）
```

## 数据更新

替换 `src/data/documents.json` 后重新构建即可自动同步所有页面。
所有分类、密级、实体、事件等均动态来自 JSON 数据。
