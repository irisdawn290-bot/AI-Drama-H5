# AI Drama H5 · 第一章原型

这是「谁在制造我们的快乐？」AI 漫剧新闻 H5 的首版可运行原型，当前包含沉浸式开场、Chapter 01「AI 漫剧热潮与用户观看现象」、暗黑酒红 × 暖象牙白视觉、环绕式虚构短剧封面墙、观看时间计算器、待替换视觉素材占位、滚动显现与进度条、可键盘/鼠标/触摸操作的观看动作卡片、移动端与桌面端响应式布局，以及 `prefers-reduced-motion` 无障碍降级。

## 本地预览

需要 Node.js 18+：

```bash
npm install
npm run dev
```

然后打开终端提示的本地地址（通常是 `http://localhost:5173`）。生产构建检查：`npm run build`，再运行 `npm run preview`。

## 数据与内容边界

所有问卷数字、引语、章节文字和“资料说明”都是为了站位而写的 fictional placeholder，不代表真实统计、采访或新闻事实。数据集中在 `src/main.js` 的 `MOCK_DATA`，接入真实问卷时只替换该对象，并为每项数据补充真实来源和采集时间。观看时间计算器只根据读者输入估算，不是问卷或平台统计。真正的预览入口是 Vite 的 `index.html` → `src/main.js` → `src/styles.css`；独立的 `preview.html` 已删除，避免误导。可替换素材集中在 `public/assets/`。本环境当前未提供可调用的 ImageGen 工具，因此首版影墙采用 CSS 生成的虚构视觉占位，后续可直接替换为授权图片。本仓库目前未配置公开部署。

