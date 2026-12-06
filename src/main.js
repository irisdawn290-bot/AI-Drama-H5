import './styles.css'

// MOCK_DATA：首版站位用的虚构模拟数据，禁止当作真实统计、采访或新闻事实。
const MOCK_DATA = {
  title: '谁在制造我们的快乐？',
  subtitle: 'AI漫剧热潮背后的流量、创作与注意力',
  intro: '当一集几分钟的 AI 漫剧在夜里接连播放，快乐像一枚被精准投递的糖果。我们追踪的不是某一个爆款，而是观看如何变成习惯：被什么吸引、停留多久、又为什么继续点下去。',
  cards: [
    ['01 / 入口', '一滑就开演', '竖屏、短集、连续播放，把“看一集”变成下一集的预告。'],
    ['02 / 热度', '情绪先于剧情', '爽点、反转、悬念被压缩成几秒钟的注意力钩子。'],
    ['03 / 反馈', '观看会回写创作', '每一次停留、跳过与追更，都可能成为下一次编排的暗号。']
  ],
  metrics: [
    ['模拟 01', '“我会继续看”', '问卷占位 · 非真实比例', '68%'],
    ['模拟 02', '“因为短、快、马上有反馈”', '问卷占位 · 非真实比例', '52%'],
    ['模拟 03', '“看完会去找同类内容”', '问卷占位 · 非真实比例', '41%']
  ],
  source: '资料说明：本章是新闻交互原型；数字、引语、案例均为虚构占位，待真实问卷与资料替换。'
}

const app = document.querySelector('#app')
app.innerHTML = `
<header class="topbar"><a class="brand" href="#opening">DRAMA<span>/</span>01</a><div class="progress"><span id="progressBar"></span></div><span class="top-note">AI 漫剧观察</span></header>
<main>
<section class="opening scene" id="opening" data-reveal><div class="opening-noise"></div><div class="opening-copy"><p class="kicker">AI 漫剧热潮 · 第一章</p><h1>${MOCK_DATA.title}</h1><p class="hero-subtitle">${MOCK_DATA.subtitle}</p><p class="dek">一场关于流量、创作与注意力的现场观察</p></div><div class="opening-meta"><span>向下滑动进入现场</span><span class="scroll-line"></span><span>01—03</span></div><div class="poster-frame"><div class="poster-label">待替换视觉素材<br>AI 漫剧画面占位</div><div class="poster-scan"></div></div></section>
<section class="chapter-intro scene ivory" data-reveal><div class="section-label"><span>CHAPTER 01</span><span>现象：观看正在变短</span></div><div class="chapter-grid"><div class="chapter-stamp">01</div><div><p class="kicker ink">AI 漫剧热潮与用户观看现象</p><h2>快乐被切成<br /><em>一小段一小段。</em></h2><p class="lede">${MOCK_DATA.intro}</p><div class="source-chip"><span class="source-dot"></span>${MOCK_DATA.source}</div></div></div></section>
<section class="signals scene wine" data-reveal><div class="section-label light"><span>THE SCENE</span><span>三种观看动作</span></div><div class="signal-head"><p class="kicker">从红果短剧到 AI 漫剧</p><h2>谁在制造<br /><em>我们的快乐？</em></h2></div><div class="signal-list">${MOCK_DATA.cards.map((item, index) => `<article class="signal-card" tabindex="0"><span class="signal-number">0${index + 1}</span><div><p class="card-kicker">${item[0]}</p><h3>${item[1]}</h3><p>${item[2]}</p></div><span class="arrow">↗</span></article>`).join('')}</div></section>
<section class="pulse scene ivory" data-reveal><div class="section-label"><span>THE PULSE</span><span>模拟问卷站位</span></div><div class="pulse-layout"><div><p class="kicker ink">一组等待被替换的答案</p><h2>观看之后，<br /><em>我们留下什么？</em></h2><p class="body-copy">真实问卷数据接入前，先用明确标记的模拟数据呈现信息层级。</p><span class="source-chip dark"><span class="source-dot"></span>MOCK_DATA · fictional placeholder</span></div><div class="pulse-stack" role="list">${MOCK_DATA.metrics.map((item, index) => `<div class="pulse-row" role="listitem"><span class="pulse-index">0${index + 1}</span><div class="pulse-bar"><span style="--w:${item[3]}"></span></div><div class="pulse-text"><strong>${item[0]} · ${item[3]}</strong><small>${item[1]}<br />${item[2]}</small></div></div>`).join('')}</div></div></section>
<section class="quote-scene scene" data-reveal><div class="quote-mark">“</div><blockquote>“我本来只想看一集，结果它刚好停在最想知道的地方。”</blockquote><p class="quote-note">虚构占位语句｜非真实采访</p><div class="quote-rule"></div><p class="quote-footer">注意力不是突然消失的。<br />它只是被重新编排了。</p></section>
<section class="chapter-end scene wine" data-reveal><div class="chapter-end-inner"><p class="kicker">CHAPTER 01 / END</p><h2>热度从屏幕开始，<br /><em>也从屏幕外扩散。</em></h2><button class="next-button" id="nextChapter" type="button">下一章预告 <span>→</span></button><div class="chapter-nav"><span class="active">01 现象</span><span>02 切面</span><span>03 回声</span></div></div><div class="end-orbit"></div></section>
</main><footer class="footer"><span>AI 漫剧观察 · 视觉交互原型</span><span>全部内容均为原型占位</span></footer>`

const enhancement = document.createElement('style')
enhancement.textContent = `.hero-subtitle{position:relative;z-index:2;max-width:650px;margin:1.8rem 0 0;color:var(--paper);font:1.25rem/1.6 var(--serif);letter-spacing:.04em}.top-note{color:#fff;font:.62rem var(--mono);letter-spacing:.08em}.poster-frame{position:absolute;z-index:1;right:8vw;top:18vh;width:min(27vw,330px);height:min(58vh,520px);border:1px solid rgba(207,49,73,.58);background:linear-gradient(155deg,rgba(207,49,73,.28),rgba(22,12,17,.1) 45%,rgba(241,234,220,.08));transform:rotate(8deg);box-shadow:0 30px 80px rgba(0,0,0,.28)}.poster-frame:before{content:'';position:absolute;inset:10% 12% 28%;border:1px solid rgba(241,234,220,.2)}.poster-frame:after{content:'';position:absolute;left:12%;right:12%;bottom:14%;height:1px;background:var(--red)}.poster-label{position:absolute;left:13%;right:13%;bottom:7%;color:var(--paper-dim);font:.58rem/1.5 var(--mono);letter-spacing:.06em}.poster-scan{position:absolute;left:12%;right:12%;top:34%;height:20%;background:repeating-linear-gradient(0deg,transparent 0 7px,rgba(207,49,73,.4) 8px 9px);animation:scan 3s linear infinite}.opening-copy{max-width:780px;margin-right:20vw}@keyframes scan{0%{transform:translateY(-20px);opacity:0}25%,75%{opacity:1}100%{transform:translateY(130px);opacity:0}}@media(max-width:720px){.poster-frame{right:5vw;top:28vh;width:38vw;height:38vh;opacity:.72}.opening-copy{margin-right:0}.hero-subtitle{font-size:1rem}.top-note{display:none}}`
document.head.append(enhancement)
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.16 })
document.querySelectorAll('[data-reveal]').forEach((scene) => observer.observe(scene))
document.querySelector('#opening').classList.add('is-visible')
const progressBar = document.querySelector('#progressBar')
const updateProgress = () => { const max = document.documentElement.scrollHeight - window.innerHeight; progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%` }
window.addEventListener('scroll', updateProgress, { passive: true }); updateProgress()
document.querySelectorAll('.signal-card').forEach((card) => { const toggle = () => card.classList.toggle('expanded'); card.addEventListener('click', toggle); card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle() } }) })
document.querySelector('#nextChapter').addEventListener('click', () => { const nav = document.querySelector('.chapter-nav'); nav.scrollIntoView({ behavior: 'smooth', block: 'center' }); nav.classList.add('pulse-once'); window.setTimeout(() => nav.classList.remove('pulse-once'), 900) })

