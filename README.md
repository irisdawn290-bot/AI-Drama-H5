# AI 漫剧融合新闻 H5

这是一个连续阅读的互动新闻专题，包含观看现象、内容生产和观看之后三个板块。现阶段使用暖白底色、克莱因蓝与活力橙的新闻杂志视觉系统，首页有 24 张独立的原创虚构封面。

## 本地预览

需要 Node.js 18 或更新版本。

```bash
npm install
npm run dev
```

生产构建可用 `npm run build`，本地查看构建结果可用 `npm run preview`。

## 项目结构

`src/theme.css` 集中管理新版颜色、字体和页面视觉规则。`public/assets/drama-posters/` 中的 `poster-01.jpg` 至 `poster-24.jpg` 对应首页封面墙，均为原创 AI 生成的虚构示意，不对应真实上线作品。替换单张封面时保留文件名即可。

新闻数据、引用和来源说明保留在各章节模块中。时间计算器及其它互动只反映读者自己的操作，不会写入全站投票。

## 发布

合并到 `main` 分支后的更新由 GitHub Actions 构建并部署到 GitHub Pages。

