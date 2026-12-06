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
  covers: [
    ['虚构占位 01', '凌晨三点的反转', 'cover-a'], ['虚构占位 02', '她的下一集', 'cover-b'],
    ['虚构占位 03', '热搜之外', 'cover-c'], ['虚构占位 04', '一秒入戏', 'cover-d'],
    ['虚构占位 05', '循环播放', 'cover-e'], ['虚构占位 06', '谁在追更', 'cover-f'],
    ['虚构占位 07', '情绪上钩', 'cover-g'], ['虚构占位 08', '暂停以后', 'cover-h'],
    ['虚构占位 09', '短集长夜', 'cover-i']
  ],
  source: '资料说明：本章是新闻交互原型；数字、引语、案例均为虚构占位，待真实问卷与资料替换。'
}

const app = document.querySelector('#app')
app.innerHTML = `
<header class="topbar"><a class="brand" href="#opening">DRAMA<span>/</span>01</a><div class="progress"><span id="progressBar"></span></div><span class="top-note">AI 漫剧观察</span></header>
<main>
<section class="opening scene" id="opening" data-reveal><div class="opening-noise"></div><div class="cover-wall" id="coverWall" aria-label="虚构 AI 漫剧封面墙">${MOCK_DATA.covers.map((cover, index) => `<button class="cover-card ${cover[2]}" data-cover-index="${index}" type="button" aria-label="查看 ${cover[0]}：${cover[1]}"><span>${cover[0]}</span><strong>${cover[1]}</strong><i>AI 漫剧视觉占位</i></button>`).join('')}</div><div class="opening-copy"><p class="kicker">AI 漫剧热潮 · 第一章</p><h1>${MOCK_DATA.title}</h1><p class="hero-subtitle">${MOCK_DATA.subtitle}</p><p class="dek">一场关于流量、创作与注意力的现场观察</p></div><div class="opening-meta"><span>左右滑动，探索短剧世界</span><span class="scroll-line"></span><span>01—03</span></div><div class="poster-frame"><div class="poster-label">待替换视觉素材<br>AI 漫剧画面占位</div><div class="poster-scan"></div></div></section>
<section class="chapter-intro scene ivory" data-reveal><div class="section-label"><span>CHAPTER 01</span><span>现象：观看正在变短</span></div><div class="chapter-grid"><div class="chapter-stamp">01</div><div><p class="kicker ink">AI 漫剧热潮与用户观看现象</p><h2>快乐被切成<br /><em>一小段一小段。</em></h2><p class="lede">${MOCK_DATA.intro}</p><div class="source-chip"><span class="source-dot"></span>${MOCK_DATA.source}</div></div></div></section>
<section class="signals scene wine" data-reveal><div class="section-label light"><span>THE SCENE</span><span>三种观看动作</span></div><div class="signal-head"><p class="kicker">从红果短剧到 AI 漫剧</p><h2>谁在制造<br /><em>我们的快乐？</em></h2></div><div class="signal-list">${MOCK_DATA.cards.map((item, index) => `<article class="signal-card" tabindex="0"><span class="signal-number">0${index + 1}</span><div><p class="card-kicker">${item[0]}</p><h3>${item[1]}</h3><p>${item[2]}</p></div><span class="arrow">↗</span></article>`).join('')}</div></section>
<section class="pulse scene ivory" data-reveal><div class="section-label"><span>THE PULSE</span><span>模拟问卷站位</span></div><div class="pulse-layout"><div><p class="kicker ink">一组等待被替换的答案</p><h2>观看之后，<br /><em>我们留下什么？</em></h2><p class="body-copy">真实问卷数据接入前，先用明确标记的模拟数据呈现信息层级。</p><span class="source-chip dark"><span class="source-dot"></span>MOCK_DATA · fictional placeholder</span></div><div class="pulse-stack" role="list">${MOCK_DATA.metrics.map((item, index) => `<div class="pulse-row" role="listitem"><span class="pulse-index">0${index + 1}</span><div class="pulse-bar"><span style="--w:${item[3]}"></span></div><div class="pulse-text"><strong>${item[0]} · ${item[3]}</strong><small>${item[1]}<br />${item[2]}</small></div></div>`).join('')}</div></div></section>
<section class="time-tool scene wine" data-reveal><div class="section-label light"><span>THE TIME YOU GIVE</span><span>个人估算工具</span></div><div class="time-grid"><div><p class="kicker">你把多少时间交给了短剧？</p><h2>把“再看一集”<br /><em>换算成时间。</em></h2><p class="time-note">根据你的个人输入计算估算结果，不是问卷调查数据，也不是平台统计。</p></div><div class="time-controls"><label>平均每天观看 <output id="hoursOutput">2.0</output> 小时<input id="hoursRange" type="range" min="0" max="12" step="0.5" value="2" /></label><label>一周观看 <output id="daysOutput">5</output> 天<input id="daysRange" type="range" min="0" max="7" step="1" value="5" /></label><div class="time-results"><div><strong id="weeklyHours">10.0</strong><span>小时 / 周</span></div><div><strong id="monthlyHours">43.0</strong><span>小时 / 月</span></div><div><strong id="yearlyHours">520</strong><span>小时 / 年</span></div><div class="day-result"><strong id="yearlyDays">21.7</strong><span>个完整 24 小时日 / 年</span></div></div></div></div></section>
<section class="quote-scene scene" data-reveal><div class="quote-mark">“</div><blockquote>“我本来只想看一集，结果它刚好停在最想知道的地方。”</blockquote><p class="quote-note">虚构占位语句｜非真实采访</p><div class="quote-rule"></div><p class="quote-footer">注意力不是突然消失的。<br />它只是被重新编排了。</p></section>
<section class="chapter-end scene wine" data-reveal><div class="chapter-end-inner"><p class="kicker">CHAPTER 01 / END</p><h2>热度从屏幕开始，<br /><em>也从屏幕外扩散。</em></h2><button class="next-button" id="nextChapter" type="button">下一章预告 <span>→</span></button><div class="chapter-nav"><span class="active">01 现象</span><span>02 切面</span><span>03 回声</span></div></div><div class="end-orbit"></div></section>
</main><footer class="footer"><span>AI 漫剧观察 · 视觉交互原型</span><span>全部内容均为原型占位</span></footer>`

const enhancement = document.createElement('style')
enhancement.textContent = `.hero-subtitle{position:relative;z-index:8;max-width:650px;margin:1.8rem 0 0;color:var(--paper);font:1.25rem/1.6 var(--serif);letter-spacing:.04em}.top-note{color:#fff;font:.62rem var(--mono);letter-spacing:.08em}.poster-frame{display:none}.opening-copy{max-width:780px;margin-right:0;z-index:8}.cover-wall{position:absolute;inset:0;z-index:2;perspective:1200px;overflow:hidden;touch-action:pan-y}.cover-card{position:absolute;left:50%;top:51%;width:clamp(112px,12vw,176px);height:clamp(210px,30vh,320px);border:1px solid rgba(241,234,220,.35);color:var(--paper);padding:1rem .8rem;text-align:left;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(155deg,#731d36,#180b12 68%);box-shadow:0 18px 40px #0008;transform:translate(-50%,-50%) translateX(var(--x)) translateZ(var(--z)) rotateY(var(--ry)) rotateZ(var(--rz));transition:filter .35s,opacity .35s,transform .35s;cursor:grab;user-select:none}.cover-card:before{content:'';position:absolute;inset:13% 12% 25%;background:radial-gradient(circle at 58% 28%,#cf3149aa,transparent 28%),linear-gradient(160deg,#d3a07a33,#12080d 72%);mix-blend-mode:screen}.cover-card span,.cover-card strong,.cover-card i{position:relative;z-index:1}.cover-card span{font:.55rem var(--mono);letter-spacing:.08em}.cover-card strong{font:600 1.15rem/1.1 var(--serif);letter-spacing:-.05em}.cover-card i{font:.5rem var(--mono);font-style:normal;color:#f1eadcaa}.cover-card.is-active{filter:none;opacity:1;transform:translate(-50%,-50%) translateX(var(--x)) translateZ(180px) rotateY(0deg) rotateZ(0deg);border-color:var(--red);box-shadow:0 22px 70px #cf314955}.cover-card:not(.is-active){filter:saturate(.55) brightness(.5);opacity:.68}.cover-card.cover-a{--x:-42vw;--z:-260px;--ry:28deg;--rz:-8deg}.cover-card.cover-b{--x:-29vw;--z:-120px;--ry:20deg;--rz:-5deg}.cover-card.cover-c{--x:-16vw;--z:-40px;--ry:11deg;--rz:-2deg}.cover-card.cover-d{--x:0vw;--z:180px;--ry:0deg;--rz:0deg}.cover-card.cover-e{--x:16vw;--z:-40px;--ry:-11deg;--rz:2deg}.cover-card.cover-f{--x:29vw;--z:-120px;--ry:-20deg;--rz:5deg}.cover-card.cover-g{--x:42vw;--z:-260px;--ry:-28deg;--rz:8deg}.cover-card.cover-h{--x:-49vw;--z:-360px;--ry:35deg;--rz:-11deg}.cover-card.cover-i{--x:49vw;--z:-360px;--ry:-35deg;--rz:11deg}.time-tool{min-height:auto;padding:7rem 8vw 8rem}.time-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:9vw;max-width:1100px;margin:8vh auto 0;align-items:center}.time-grid h2{font-size:clamp(3rem,7vw,7rem)}.time-note{max-width:420px;color:var(--dim);font:.78rem/1.8 var(--mono)}.time-controls label{display:grid;gap:.75rem;margin:1.5rem 0;color:var(--paper);font:.8rem var(--mono)}.time-controls output{color:var(--red);font-size:1.5rem}.time-controls input{width:100%;accent-color:var(--red)}.time-results{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;margin-top:2.5rem;background:var(--line)}.time-results>div{min-height:130px;padding:1.2rem;background:rgba(22,12,17,.45);display:flex;flex-direction:column;justify-content:space-between}.time-results strong{font:600 clamp(2rem,4vw,4rem) var(--serif);color:var(--paper)}.time-results span{color:var(--dim);font:.58rem var(--mono)}.time-results .day-result{grid-column:1/-1;min-height:90px}.time-results .day-result strong{color:var(--red)}@keyframes scan{0%{transform:translateY(-20px);opacity:0}25%,75%{opacity:1}100%{transform:translateY(130px);opacity:0}}@media(max-width:720px){.cover-wall{inset:10% 0 20%;perspective:none}.cover-card{top:52%;width:118px;height:220px}.cover-card.cover-a{--x:-245px;--z:0px;--ry:0deg;--rz:-8deg}.cover-card.cover-b{--x:-122px;--z:0px;--ry:0deg;--rz:-4deg}.cover-card.cover-c{--x:0px;--z:120px;--ry:0deg;--rz:0deg}.cover-card.cover-d{--x:122px;--z:0px;--ry:0deg;--rz:4deg}.cover-card.cover-e{--x:245px;--z:0px;--ry:0deg;--rz:8deg}.cover-card.cover-f,.cover-card.cover-g,.cover-card.cover-h,.cover-card.cover-i{display:none}.opening-copy{width:82vw;margin-top:-20vh}.hero-subtitle{font-size:1rem}.time-grid{display:block;margin-top:6vh}.time-results{grid-template-columns:1fr 1fr}.time-results>div{min-height:105px}.time-results>div:nth-child(3){grid-column:1/-1}.time-results .day-result{grid-column:1/-1}.top-note{display:none}}`
document.head.append(enhancement)
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.16 })
document.querySelectorAll('[data-reveal]').forEach((scene) => observer.observe(scene))
document.querySelector('#opening').classList.add('is-visible')
const progressBar = document.querySelector('#progressBar')
const updateProgress = () => { const max = document.documentElement.scrollHeight - window.innerHeight; progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%` }
window.addEventListener('scroll', updateProgress, { passive: true }); updateProgress()
document.querySelectorAll('.signal-card').forEach((card) => { const toggle = () => card.classList.toggle('expanded'); card.addEventListener('click', toggle); card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle() } }) })
const coverWall = document.querySelector('#coverWall')
const covers = [...coverWall.querySelectorAll('.cover-card')]
let coverIndex = 4
let dragStart = null
const setCover = (next) => { coverIndex = (next + covers.length) % covers.length; covers.forEach((cover, index) => cover.classList.toggle('is-active', index === coverIndex)) }
setCover(coverIndex)
const stepCover = (direction) => setCover(coverIndex + direction)
coverWall.addEventListener('pointerdown', (event) => { dragStart = event.clientX; coverWall.setPointerCapture?.(event.pointerId) })
coverWall.addEventListener('pointerup', (event) => { if (dragStart === null) return; const delta = event.clientX - dragStart; if (Math.abs(delta) > 28) stepCover(delta < 0 ? 1 : -1); dragStart = null })
coverWall.addEventListener('touchstart', (event) => { dragStart = event.changedTouches[0].clientX }, { passive: true })
coverWall.addEventListener('touchend', (event) => { if (dragStart === null) return; const delta = event.changedTouches[0].clientX - dragStart; if (Math.abs(delta) > 28) stepCover(delta < 0 ? 1 : -1); dragStart = null }, { passive: true })
covers.forEach((cover, index) => cover.addEventListener('click', () => setCover(index)))
const hoursRange = document.querySelector('#hoursRange')
const daysRange = document.querySelector('#daysRange')
const updateTime = () => { const hours = Number(hoursRange.value); const days = Number(daysRange.value); const weekly = hours * days; const monthly = weekly * 4.3; const yearly = weekly * 52; document.querySelector('#hoursOutput').value = hours.toFixed(1); document.querySelector('#daysOutput').value = days; document.querySelector('#weeklyHours').textContent = weekly.toFixed(1); document.querySelector('#monthlyHours').textContent = monthly.toFixed(1); document.querySelector('#yearlyHours').textContent = yearly.toFixed(1); document.querySelector('#yearlyDays').textContent = (yearly / 24).toFixed(1) }
hoursRange.addEventListener('input', updateTime); daysRange.addEventListener('input', updateTime); updateTime()
document.querySelector('#nextChapter').addEventListener('click', () => { const nav = document.querySelector('.chapter-nav'); nav.scrollIntoView({ behavior: 'smooth', block: 'center' }); nav.classList.add('pulse-once'); window.setTimeout(() => nav.classList.remove('pulse-once'), 900) })

