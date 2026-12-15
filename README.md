# 谁在制造我们的快乐？

AI 漫剧融合新闻 H5，包含观看现象、内容生产与观看之后三个连续板块。

## 本地预览

需要 Node.js 20 或更新版本。

```bash
npm ci
npm run dev
```

打开终端显示的地址。发布构建：`npm run build`；预览构建结果：`npm run preview`。

## 问卷图表

`src/survey.js` 保存问卷统计人数、说明和图表文案。数据来自项目组提供的问卷星统计截图，有效样本 28 份。单选图按人数分配圆环；多选图可点选项目，圆环表示该项选择人数占 28 人的比例，其余为未选择该项的人数。多选各项比例之和可以超过 100%。

`src/survey.css` 控制图表与正文的响应式布局。`scripts/render-news.mjs` 在开发和构建前生成包含正文与图表的 HTML；交互增强位于 `src/main.js`。正文和初始图表无需等待脚本执行即可显示。

## 发布

`main` 分支更新后，`.github/workflows/deploy-pages.yml` 构建并发布到 GitHub Pages。仓库的 Settings → Pages → Build and deployment → Source 需选择 GitHub Actions。发布结果以 Actions 中的部署记录为准。

观看时间计算器使用读者输入进行估算，不属于问卷统计。
