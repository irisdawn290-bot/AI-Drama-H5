import { writeFile } from 'node:fs/promises'
import { covers } from '../src/covers.js'
import { newsMarkup } from '../src/survey.js'

const posters = covers.map(([title, genre], index) =>
  '<button class="cover-card cover-' + index + '" type="button" data-cover-index="' + index + '" data-poster-src="./assets/drama-posters/poster-' + String(index + 1).padStart(2, '0') + '.jpg" aria-label="虚构封面：' + title + '">' +
  '<span>虚构封面</span><strong>' + title + '</strong><i>' + genre + ' · AI 漫剧视觉示意</i></button>'
).join('')

const feedItems = [2, 14, 9, 18, 5].map((coverIndex, index) => {
  const [title, genre] = covers[coverIndex]
  const src = './assets/drama-posters/poster-' + String(coverIndex + 1).padStart(2, '0') + '.jpg'
  return '<article class="feed-scene' + (index === 0 ? ' is-current' : '') + '" data-feed-scene="' + index + '" aria-hidden="' + (index !== 0) + '">' +
    '<img src="' + src + '" alt="虚构示意画面：' + title + '" draggable="false">' +
    '<div class="feed-scene-copy"><span>' + genre + ' · AI 生成示意</span><strong>' + title + '</strong></div></article>'
}).join('')

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#F4F1EA">
<meta name="description" content="谁在制造我们的快乐？AI 漫剧热潮背后的流量、创作与注意力">
<title>谁在制造我们的快乐？｜AI 漫剧观察</title>
<script>
(() => {
  try {
    const navigation = performance.getEntriesByType('navigation')[0]
    // A stale section fragment can be carried into a fresh shared-link visit.
    // Clear it only for a new navigation; reloads and browser back/forward keep
    // their native reading-position restoration.
    if (navigation?.type === 'navigate' && location.hash && matchMedia('(max-width: 760px)').matches) {
      const cleanUrl = new URL(location.href)
      cleanUrl.hash = ''
      history.replaceState(history.state, '', cleanUrl)
      window.scrollTo(0, 0)
    }
  } catch (_) { /* keep the browser's native navigation behavior */ }
})()
</script>
<link rel="stylesheet" href="./src/styles.css">
<link rel="stylesheet" href="./src/hero.css">
<link rel="stylesheet" href="./src/survey.css">
<link rel="stylesheet" href="./src/chapter-one.css">
<link rel="stylesheet" href="./src/chapter-two.css">
<link rel="stylesheet" href="./src/chapter-three.css">
<link rel="stylesheet" href="./src/theme.css">
</head><body>
<header class="topbar"><div class="progress"><span id="progressBar"></span></div><span class="top-note">AI 漫剧观察</span></header>
<main><section class="opening scene" id="opening"><div class="opening-paper-texture" aria-hidden="true"></div>
<header class="opening-masthead"><div><strong>AI 漫剧观察</strong><span>A NEWS FEATURE</span></div><p>流量 <i>·</i> 创作 <i>·</i> 注意力 <b aria-hidden="true">✦</b></p></header>
<div class="opening-layout"><div class="opening-copy"><p class="kicker">融合新闻 · 特别报道</p>
<h1><span>谁在制造</span><span>我们的<span class="hero-title-accent">快乐？</span></span></h1>
<p class="hero-subtitle">AI 漫剧热潮背后的流量、创作与注意力</p>
<a class="start-journey" href="#viewing" id="startJourney">开启短剧之旅 <span aria-hidden="true">→</span></a>
<svg class="hero-underline" viewBox="0 0 360 34" aria-hidden="true"><path d="M4 20 C78 5 141 31 214 17 S318 10 354 16"/><path d="M78 29 C141 23 228 29 294 20"/></svg>
</div><div class="hero-art" aria-label="由虚构漫剧封面和模拟信息流组成的编辑拼贴">
<div class="hero-art-stamp hero-stamp-top">AI DRAMA<br>INSIGHT / 2026</div>
<div class="cover-wall hero-poster-field" id="coverWall" aria-label="虚构漫剧封面拼贴">${posters}</div>
<div class="phone-feed" id="heroFeed" aria-label="模拟短剧推荐信息流" tabindex="0">
  <div class="phone-hardware"><span></span><i></i></div>
  <header class="feed-header"><button type="button" id="feedPrev" aria-label="上一条画面">‹</button><strong>AI 漫剧</strong><span>推荐</span><span>热门</span><b aria-hidden="true">⌕</b></header>
  <div class="phone-feed-viewport" id="feedViewport" aria-label="上下滑动切换虚构示意画面">${feedItems}
    <div class="feed-screen-label"><span>模拟信息流</span><span id="feedEpisode">01 / 05</span></div>
    <button class="feed-next-hit" type="button" id="feedNext" aria-label="切换下一集"><span aria-hidden="true">▶</span></button>
    <div class="feed-side-actions" aria-hidden="true"><span>♡</span><span>▤</span><span>☆</span></div>
    <div class="feed-caption"><small>虚构作品 · 仅作视觉示意</small><strong id="feedTitle">${covers[2][0]}</strong></div>
    <div class="feed-progress-track"><span id="feedProgress"></span></div>
  </div>
</div>
<div class="hero-paper-note hero-note-left"><span>AI 生成</span><span>分镜制作</span><span>高效量产</span></div>
<div class="hero-paper-note hero-note-right">下一集<br>再看一集……</div>
<div class="hero-art-stamp hero-stamp-bottom">视觉示意素材<br>不对应真实作品</div>
<svg class="hero-loop" viewBox="0 0 240 110" aria-hidden="true"><path d="M12 80 C42 18 101 11 126 45 C151 80 72 103 78 65 C84 29 181 30 222 15"/></svg>
</div></div>
</section><dialog class="poster-dialog" id="posterDialog" aria-label="虚构漫剧封面预览"><form method="dialog"><button class="poster-dialog-close" aria-label="关闭封面预览">×</button></form><img alt=""><div><p class="poster-dialog-label">原创示意素材 · 虚构作品</p><h2></h2><p class="poster-dialog-genre"></p></div></dialog>${newsMarkup()}</main>
<footer class="footer">
<section class="production-team" aria-labelledby="productionTeamTitle">
  <p class="production-team-kicker">CREDITS · 制作名单</p>
  <h2 id="productionTeamTitle">制作团队</h2>
  <div class="production-team-grid">
    <article class="team-member"><h3>李乐彦 <span>组长</span></h3><p>统筹策划 · 问卷设计 · 新闻撰写</p></article>
    <article class="team-member"><h3>王紫苓</h3><p>内容策划 · 问卷设计 · 新闻撰写</p></article>
    <article class="team-member"><h3>许宏佳</h3><p>AI 辅助开发 · H5 交互制作</p></article>
    <article class="team-member"><h3>张雅彤</h3><p>AI 辅助开发 · H5 交互制作</p></article>
  </div>
</section>
<div class="footer-bottom"><span>AI 漫剧观察</span><a href="#opening">回到开头 ↑</a></div>
</footer>
<script type="module" src="./src/main.js"></script></body></html>`

await writeFile(new URL('../index.html', import.meta.url), html, 'utf8')

