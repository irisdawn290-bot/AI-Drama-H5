import './styles.css'

// MOCK_DATA：仅用于首版原型站位，全部为虚构占位数据。
const MOCK_DATA = {
  eyebrow: 'AI 时代观察 · 01',
  title: '全民进入\n大红果时代',
  dek: '当一个图标从屏幕里长出来，\n它就不再只是工具。',
  intro: '我们正在经历一场悄无声息的迁徙：从搜索框、聊天窗口，到一个会“看”、会“听”、会替你完成任务的红色入口。它先改变我们的手势，再改变我们对“知道”的想象。',
  signal: [
    { kicker: '01 / 入口', title: '从输入到点选', body: '越来越多的任务，从“问一句”开始。' },
    { kicker: '02 / 习惯', title: '从工具到陪伴', body: '每一次打开，都像推开一扇熟悉的门。' },
    { kicker: '03 / 想象', title: '从答案到共创', body: '我们不只索取结果，也开始一起制造。' }
  ],
  pulse: [
    { value: '模拟 01', label: '日常入口感知', note: '问卷占位 · 非真实统计' },
    { value: '模拟 02', label: '主动尝试频率', note: '问卷占位 · 非真实统计' },
    { value: '模拟 03', label: '期待的下一步', note: '问卷占位 · 非真实统计' }
  ],
  quote: '“我只是想让它帮我把事情说清楚。”',
  quoteNote: '虚构占位语句｜非真实采访',
  source: '资料说明：本章内容为视觉与交互原型，数据、引语与案例均为虚构占位，不构成新闻事实。'
}

const app = document.querySelector('#app')
app.innerHTML = `
<header class="topbar"><a class="brand" href="#opening">DRAMA<span>/</span>01</a><div class="progress"><span id="progressBar"></span></div><button class="sound-toggle" id="soundToggle" type="button" aria-pressed="false"><span class="sound-dot"></span><span class="sound-label">环境声</span></button></header>
<main>
<section class="opening scene" id="opening" data-reveal><div class="opening-noise"></div><div class="opening-orbit orbit-a"></div><div class="opening-orbit orbit-b"></div><div class="opening-copy"><p class="kicker">${MOCK_DATA.eyebrow}</p><h1>${MOCK_DATA.title.replaceAll('\\n', '<br />')}</h1><p class="dek">${MOCK_DATA.dek.replaceAll('\\n', '<br />')}</p></div><div class="opening-meta"><span>向下滑动进入现场</span><span class="scroll-line"></span><span class="meta-index">01—03</span></div><div class="red-fruit"><span></span></div></section>
<section class="chapter-intro scene ivory" id="chapter-01" data-reveal><div class="section-label"><span>CHAPTER 01</span><span>现象</span></div><div class="chapter-grid"><div class="chapter-stamp">01</div><div><p class="kicker ink">${MOCK_DATA.eyebrow}</p><h2>一个入口，<br /><em>一整套新习惯。</em></h2><p class="lede">${MOCK_DATA.intro}</p><div class="source-chip"><span class="source-dot"></span>${MOCK_DATA.source}</div></div></div></section>
<section class="signals scene wine" data-reveal><div class="section-label light"><span>THE SIGNALS</span><span>三个微小变化</span></div><div class="signal-head"><p class="kicker">先发生在手上，然后发生在心里</p><h2>我们如何<br /><em>进入大红果时代</em></h2></div><div class="signal-list">${MOCK_DATA.signal.map((item, index) => `<article class="signal-card" tabindex="0"><span class="signal-number">0${index + 1}</span><div><p class="card-kicker">${item.kicker}</p><h3>${item.title}</h3><p>${item.body}</p></div><span class="arrow">↗</span></article>`).join('')}</div></section>
<section class="pulse scene ivory" data-reveal><div class="section-label"><span>THE PULSE</span><span>模拟问卷站位</span></div><div class="pulse-layout"><div><p class="kicker ink">一组还没有被填满的空白</p><h2>每一次<br /><em>“试试看”</em></h2><p class="body-copy">这是数据到来之前的临时舞台。我们先把问题摆在这里，等待真实的回答进入。</p><span class="source-chip dark"><span class="source-dot"></span>MOCK_DATA · fictional placeholder</span></div><div class="pulse-stack">${MOCK_DATA.pulse.map((item, index) => `<div class="pulse-row"><span class="pulse-index">0${index + 1}</span><div class="pulse-bar"><span style="--w:${35 + index * 22}%"></span></div><div class="pulse-text"><strong>${item.value}</strong><small>${item.label}<br />${item.note}</small></div></div>`).join('')}</div></div></section>
<section class="quote-scene scene" data-reveal><div class="quote-mark">“</div><blockquote>${MOCK_DATA.quote}</blockquote><p class="quote-note">${MOCK_DATA.quoteNote}</p><div class="quote-rule"></div><p class="quote-footer">当技术变得足够近，<br />我们开始重新描述自己。</p></section>
<section class="chapter-end scene wine" data-reveal><div class="chapter-end-inner"><p class="kicker">CHAPTER 01 / END</p><h2>入口已经打开。<br /><em>下一章，进入切面。</em></h2><button class="next-button" id="nextChapter" type="button">下一章预告 <span>→</span></button><div class="chapter-nav"><span class="active">01 现象</span><span>02 切面</span><span>03 回声</span></div></div><div class="end-orbit"></div></section>
</main><footer class="footer"><span>AI 时代观察 · 视觉交互原型</span><span>本页面不含真实新闻数据</span></footer>`

const scenes = [...document.querySelectorAll('[data-reveal]')]
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.16 })
scenes.forEach((scene) => observer.observe(scene))
const progressBar = document.querySelector('#progressBar')
const updateProgress = () => { const max = document.documentElement.scrollHeight - window.innerHeight; progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%` }
window.addEventListener('scroll', updateProgress, { passive: true }); updateProgress()
const soundToggle = document.querySelector('#soundToggle')
soundToggle.addEventListener('click', () => { const active = soundToggle.getAttribute('aria-pressed') === 'true'; soundToggle.setAttribute('aria-pressed', String(!active)); soundToggle.classList.toggle('on', !active); soundToggle.querySelector('.sound-label').textContent = active ? '环境声' : '已静音' })
document.querySelectorAll('.signal-card').forEach((card) => { const toggle = () => card.classList.toggle('expanded'); card.addEventListener('click', toggle); card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle() } }) })
document.querySelector('#nextChapter').addEventListener('click', () => { const nav = document.querySelector('.chapter-nav'); nav.scrollIntoView({ behavior: 'smooth', block: 'center' }); nav.classList.add('pulse-once'); window.setTimeout(() => nav.classList.remove('pulse-once'), 900) })

