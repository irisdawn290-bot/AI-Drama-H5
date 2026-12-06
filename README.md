# AI Drama H5 · 第一章原型

这是「AI 时代观察」H5 的首版可运行原型，当前包含沉浸式开场、Chapter 01「现象：全民进入大红果时代」、暗黑酒红 × 暖象牙白视觉、滚动显现与进度条、可键盘/触摸操作的信号卡片、移动端与桌面端响应式布局，以及 `prefers-reduced-motion` 无障碍降级。

## 本地预览

需要 Node.js 18+：

```bash
npm install
npm run dev
```

然后打开终端提示的本地地址（通常是 `http://localhost:5173`）。生产构建检查：`npm run build`，再运行 `npm run preview`。

## 数据与内容边界

所有问卷数字、引语、章节文字和“资料说明”都是为了站位而写的 fictional placeholder，不代表真实统计、采访或新闻事实。数据集中在 `src/main.js` 的 `MOCK_DATA`，接入真实问卷时只替换该对象，并为每项数据补充真实来源和采集时间。本仓库目前只提交原型代码，未配置公开部署。

