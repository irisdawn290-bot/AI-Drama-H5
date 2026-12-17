import { writeFile } from 'node:fs/promises'
import { covers } from '../src/covers.js'
import { newsMarkup } from '../src/survey.js'

const posters = covers.map(([title, genre], index) =>
  '<button class="cover-card cover-' + index + '" type="button" data-cover-index="' + index + '" data-poster-src="./assets/drama-posters/poster-' + String(index + 1).padStart(2, '0') + '.jpg" aria-label="虚构封面：' + title + '">' +
  '<span>虚构封面</span><strong>' + title + '</strong><i>' + genre + ' · AI 漫剧视觉示意</i></button>'
).join('')

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#F5F4EF">
<meta name="description" content="谁在制造我们的快乐？AI 漫剧热潮背后的流量、创作与注意力">
<title>谁在制造我们的快乐？｜AI 漫剧观察</title>
<link rel="stylesheet" href="./src/styles.css">
<link rel="stylesheet" href="./src/hero.css">
<link rel="stylesheet" href="./src/survey.css">
<link rel="stylesheet" href="./src/chapter-one.css">
<link rel="stylesheet" href="./src/chapter-two.css">
<link rel="stylesheet" href="./src/chapter-three.css">
<link rel="stylesheet" href="./src/theme.css">
</head><body>
<header class="topbar"><div class="progress"><span id="progressBar"></span></div><span class="top-note">AI 漫剧观察</span></header>
<main><section class="opening scene" id="opening"><div class="opening-noise"></div>
<div class="cover-wall" id="coverWall" aria-label="虚构 AI 漫剧封面墙">${posters}</div>
<div class="opening-copy"><p class="kicker">融合新闻 · AI 漫剧观察</p>
<h1>谁在制造我们的快乐？</h1><p class="hero-subtitle">AI 漫剧热潮背后的流量、创作与注意力</p>
<a class="start-journey" href="#viewing" id="startJourney">开启短剧之旅 <span aria-hidden="true">→</span></a></div>
</section><dialog class="poster-dialog" id="posterDialog" aria-label="虚构漫剧封面预览"><form method="dialog"><button class="poster-dialog-close" aria-label="关闭封面预览">×</button></form><img alt=""><div><p class="poster-dialog-label">原创示意素材 · 虚构作品</p><h2></h2><p class="poster-dialog-genre"></p></div></dialog>${newsMarkup()}</main>
<footer class="footer"><span>AI 漫剧观察</span><a href="#opening">回到开头 ↑</a></footer>
<script type="module" src="./src/main.js"></script></body></html>`

await writeFile(new URL('../index.html', import.meta.url), html, 'utf8')

