import './styles.css'

// 页面数据集中管理：问卷比例为项目组提供的统计，封面名称为视觉素材标题。
const MOCK_DATA = {
  title: '谁在制造我们的快乐？',
  subtitle: 'AI漫剧热潮背后的流量、创作与注意力',
  intro: '当一集几分钟的 AI 漫剧在夜里接连播放，快乐像一枚被精准投递的糖果。我们追踪的不是某一部作品，而是观看如何变成习惯：被什么吸引、停留多久、又为什么继续点下去。',
  cards: [
    ['01 / 进入日常', '刷到就看', '问卷显示，64.29% 的受访者没有固定观看场景，通常是在信息流中刷到后观看。'],
    ['02 / 碎片时间', '通勤与睡前', '通勤、排队等碎片时间和睡前放松场景各占 50%，学习、工作间隙摸鱼解压占 32.14%；数据来自项目组问卷。'],
    ['03 / 观看频率', '从偶尔到持续', '每周观看 4 次及以上占 14.29%，每周 1—3 次占 25%；每月 1—3 次占 25%。']
  ],
  metrics: [
    ['每周 4 次及以上', '高频观看', '项目组问卷统计', '14.29%'],
    ['每周 1—3 次', '稳定观看', '项目组问卷统计', '25%'],
    ['每月 1—3 次', '低频观看', '项目组问卷统计', '25%'],
    ['仅零星观看', '偶尔观看', '项目组问卷统计', '17.86%'],
    ['从未观看红果 AI 漫剧', '尚未进入', '项目组问卷统计', '17.86%']
  ],
  industry: [
    ['网文 IP', '故事来源', '网络文学 IP 进入改编池；授权关系、改编数量与番茄小说样本需回到原始资料核对。'],
    ['剧本加工', '节奏重写', '长叙事被拆成短集、冲突和悬念；编剧流程、周期和人力需以制作方资料核对。'],
    ['AI 生成', '画面生产', '角色、场景、镜头和配音进入生成与人工筛选流程；工具链和人工介入比例需以项目记录核对。'],
    ['后期制作', '声音与质量', '字幕、剪辑、配乐、配音和 Bug 修正共同影响成片质量；团队工时需以制作记录核对。'],
    ['平台分发', '推荐与回流', '平台承担上线、推荐和反馈回流；投流规则、分发数据与创作者访谈需回到公开资料核对。']
  ],
  comparison: [
    ['制作方式', '真人拍摄 + 现场调度', '生成式画面 + 人工筛选与后期', '生产方式说明'],
    ['成本与周期', '受演员、场地与拍摄安排影响', '受工具、人工筛选与后期安排影响', '需结合具体作品判断'],
    ['人员需求', '演员、导演、摄影、场务等', '编剧、美术、剪辑、配音等', '岗位组合不同']
  ],
  covers: [
    ['视觉封面 01', '凤阙回声', '古装'], ['视觉封面 02', '她的下一集', '都市爱情'], ['视觉封面 03', '热搜之外', '悬疑'],
    ['视觉封面 04', '一秒入戏', '奇幻'], ['视觉封面 05', '循环播放', '逆袭'], ['视觉封面 06', '谁在追更', '家庭伦理'],
    ['视觉封面 07', '情绪上钩', '都市爱情'], ['视觉封面 08', '暂停以后', '悬疑'], ['视觉封面 09', '短集长夜', '古装'],
    ['视觉封面 10', '镜中来客', '奇幻'], ['视觉封面 11', '回到雨季', '都市爱情'], ['视觉封面 12', '沉默证词', '悬疑'],
    ['视觉封面 13', '逆风开局', '逆袭'], ['视觉封面 14', '家门以后', '家庭伦理'], ['视觉封面 15', '月下长安', '古装'],
    ['视觉封面 16', '梦境加载中', '奇幻'], ['视觉封面 17', '三十秒心动', '都市爱情'], ['视觉封面 18', '最后一页', '悬疑'],
    ['视觉封面 19', '落雪之后', '家庭伦理'], ['视觉封面 20', '霓虹证词', '悬疑'], ['视觉封面 21', '长安新梦', '古装'],
    ['视觉封面 22', '她从雾中来', '奇幻'], ['视觉封面 23', '反转人生', '逆袭'], ['视觉封面 24', '心动倒计时', '都市爱情']
  ],
  source: '数据来源：问卷星调查，有效样本28份，受访者主要来自上海。数据仅反映本次受访者的观看体验与态度，不代表全国用户。'
}

const app = document.querySelector('#app')
app.innerHTML = `
<header class="topbar"><div class="progress"><span id="progressBar"></span></div><span class="top-note">AI 漫剧观察</span></header>
<main>
<section class="opening scene" id="opening" data-reveal><div class="opening-noise"></div><div class="cover-wall" id="coverWall" aria-label="AI 漫剧封面墙">${MOCK_DATA.covers.map((cover, index) => `<button class="cover-card cover-${index}" data-cover-index="${index}" type="button" aria-label="查看视觉封面 ${index + 1}：${cover[1]}"><span>视觉封面 ${String(index + 1).padStart(2, '0')}</span><strong>${cover[1]}</strong><i>${cover[2]} · AI 漫剧视觉素材</i></button>`).join('')}</div><div class="opening-copy"><p class="kicker">AI 漫剧热潮 · 观看现象</p><h1>${MOCK_DATA.title}</h1><p class="hero-subtitle">${MOCK_DATA.subtitle}</p><p class="dek">一场关于流量、创作与注意力的现场观察</p></div><div class="opening-meta"><span>左右滑动，探索短剧世界</span><span class="scroll-line"></span><span>正在浏览：01 / 24</span></div><div class="poster-frame"><div class="poster-label">AI 漫剧画面素材</div><div class="poster-scan"></div></div></section>
<section class="chapter-intro scene ivory" data-reveal><div class="section-label"><span>PART 01 · 观看现象</span><span>红果 AI 漫剧如何进入日常观看</span></div><div class="chapter-grid"><div class="chapter-stamp">01</div><div><p class="kicker ink">第一部分：观看现象</p><h2>快乐被切成<br /><em>一小段一小段。</em></h2><p class="lede">${MOCK_DATA.intro} 问卷有效样本量：待补充。</p><div class="source-chip"><span class="source-dot"></span>${MOCK_DATA.source}</div></div></div></section>
<section class="signals scene wine" data-reveal><div class="section-label light"><span>PART 01 · 观看现象</span><span>观看场景与频率</span></div><div class="signal-head"><p class="kicker">红果 AI 漫剧进入日常的方式</p><h2>谁在观看<br /><em>又在何时观看？</em></h2></div><div class="signal-list">${MOCK_DATA.cards.map((item, index) => `<article class="signal-card" tabindex="0"><span class="signal-number">0${index + 1}</span><div><p class="card-kicker">${item[0]}</p><h3>${item[1]}</h3><p>${item[2]}</p></div><span class="arrow">↗</span></article>`).join('')}</div></section>
<section class="industry scene" data-reveal><div class="section-label"><span>PART 02 · 生产逻辑</span><span>从网文 IP 到平台分发 · 事实待补充</span></div><div class="industry-layout"><div class="industry-copy"><p class="kicker ink">第二部分：生产逻辑</p><h2>从网文 IP 到平台分发</h2><p id="industryDetail">产业链由网文 IP、剧本加工、AI 生成、后期制作和平台分发组成；点击节点查看待补充证据。</p><span class="source-chip dark"><span class="source-dot"></span>本节不填入未经核验的行业数字</span></div><div class="industry-stage"><div class="industry-rail" id="industryRail">${MOCK_DATA.industry.map((item, index) => `<button class="industry-node ${index === 0 ? 'is-active' : ''}" data-node-index="${index}" type="button"><span>0${index + 1}</span><strong>${item[0]}</strong><small>${item[1]}</small></button>`).join('')}</div><div class="industry-controls"><button type="button" id="industryPrev">上一步</button><span id="industryStep">01 / 05</span><button type="button" id="industryNext">下一步</button></div><div class="industry-evidence" id="industryEvidence"><span>证据状态</span><strong>待补充</strong><p>${MOCK_DATA.industry[0][2]}</p></div></div></div></section>
<section class="comparison scene ivory" data-reveal><div class="section-label"><span>THE COMPARISON</span><span>真人短剧 × AI 漫剧</span></div><div class="comparison-grid"><div><p class="kicker ink">同一条赛道，两种生产方式</p><h2>差异需要<br /><em>证据来填。</em></h2><p class="body-copy">以下只保留可核对的结构性差异，成本、周期、人员数量暂不虚构。</p></div><div class="comparison-table">${MOCK_DATA.comparison.map((row) => `<div class="comparison-row"><b>${row[0]}</b><span>${row[1]}</span><span>${row[2]}</span><small>${row[3]}</small></div>`).join('')}</div></div></section>
<section class="evidence scene wine" data-reveal><div class="section-label light"><span>OPEN QUESTIONS</span><span>新闻补充清单</span></div><div class="evidence-grid"><article><p class="kicker">观看与注意力</p><h3>连续观看为何发生？</h3><p>待补充：问卷原始数据、观看时段、追更动机与访谈原声。</p></article><article><p class="kicker">同质化与创作</p><h3>谁还能保有创作空间？</h3><p>待补充：创作者访谈、平台规则、重复题材样本与收入结构。</p></article><article><p class="kicker">肖像与授权</p><h3>未经授权融脸的边界</h3><p>待补充：可靠公开案例、当事人回应、平台处理记录与法律专家意见。当前不指向任何真实个案。</p></article></div></section>
<section class="pulse scene ivory" data-reveal><div class="section-label"><span>PART 01 · 问卷数据</span><span>观看频率结构 · 有效样本量待补充</span></div><div class="pulse-layout"><div><p class="kicker ink">问卷中的观看频率</p><h2>观看进入日常，<br /><em>频率各不相同。</em></h2><p class="body-copy">以下百分比来自项目组提供的问卷统计；有效样本量和原始问卷待补充，不代表平台总体用户。</p><span class="source-chip dark"><span class="source-dot"></span>问卷统计 · 有效样本量待补充</span></div><div class="pulse-stack" role="list">${MOCK_DATA.metrics.map((item, index) => `<div class="pulse-row" role="listitem"><span class="pulse-index">0${index + 1}</span><div class="pulse-bar"><span style="--w:${item[3]}"></span></div><div class="pulse-text"><strong>${item[0]} · ${item[3]}</strong><small>${item[1]}<br />${item[2]}</small></div></div>`).join('')}</div></div></section>
<section class="time-tool scene wine" data-reveal><div class="section-label light"><span>THE TIME YOU GIVE</span><span>个人估算工具</span></div><div class="time-grid"><div><p class="kicker">你把多少时间交给了短剧？</p><h2>把“再看一集”<br /><em>换算成时间。</em></h2><p class="time-note">根据你的个人输入计算估算结果，不是问卷调查数据，也不是平台统计。</p></div><div class="time-controls"><label>平均每天观看 <output id="hoursOutput">2.0</output> 小时<input id="hoursRange" type="range" min="0" max="12" step="0.5" value="2" /></label><label>一周观看 <output id="daysOutput">5</output> 天<input id="daysRange" type="range" min="0" max="7" step="1" value="5" /></label><div class="time-results"><div><strong id="weeklyHours">10.0</strong><span>小时 / 周</span></div><div><strong id="monthlyHours">43.0</strong><span>小时 / 月</span></div><div><strong id="yearlyHours">520</strong><span>小时 / 年</span></div><div class="day-result"><strong id="yearlyDays">21.7</strong><span>个完整 24 小时日 / 年</span></div></div></div></div></section>
<section class="quote-scene scene" data-reveal><div class="quote-mark">“</div><blockquote>采访待补充</blockquote><p class="quote-note">当前没有可公开引用的真实采访原声</p><div class="quote-rule"></div><p class="quote-footer">关于效率、原创与边界的讨论，<br />还没有结束。</p></section>
<section class="chapter-end scene wine" data-reveal><div class="chapter-end-inner"><p class="kicker">三部分结构 / 第一阶段内容已呈现</p><h2>下一幕，仍在继续</h2><button class="next-button" id="nextChapter" type="button">下一幕继续 <span>→</span></button><div class="chapter-nav"><span class="active">01 观看现象</span><span>02 生产逻辑</span><span>03 观看之后</span></div></div><div class="end-orbit"></div></section>
</main><footer class="footer"><span>AI 漫剧观察 · 视觉交互原型</span><span>全部内容均为原型占位</span></footer>`

// 第一部分采用逐步解锁的滚动叙事；所有未核验数字都保持为待补充状态。
const firstPart = document.createElement('section')
firstPart.className = 'first-part-story scene ivory'
firstPart.id = 'part-1'
firstPart.dataset.reveal = ''
firstPart.innerHTML = `<div class="section-label"><span>PART 01</span><span>观看现象 · 红果 AI 漫剧进入日常</span></div><div class="story-intro"><p class="kicker ink">第一部分：观看现象</p><h2>AI 漫剧为什么<br /><em>进入日常观看？</em></h2><p class="lede">先看问卷记录的观看频率与场景，再看行业热度。以下百分比来自项目组提供的问卷统计；有效样本量待补充，外部平台数据仍待核实。</p></div><div class="story-steps"><article class="story-step is-active" data-story-step="0"><span class="story-index">01</span><div><p class="kicker ink">行业热度</p><h3>红果的使用时长与日活变化</h3><p>原始策划涉及红果用户规模、使用时长同比变化等指标。统计时间、口径和来源尚未完成核验。</p><strong class="data-status">数据待核实</strong></div><div class="story-meter"><span style="--meter:28%"></span><b>—</b><small>外部数据待补充</small></div></article><article class="story-step" data-story-step="1"><span class="story-index">02</span><div><p class="kicker ink">观看频率</p><h3>谁在看 AI 漫剧？</h3><p>每周观看 4 次及以上占 14.29%，每周 1—3 次占 25%，每月 1—3 次占 25%，仅零星观看占 17.86%，从未观看占 17.86%。有效样本量待补充。</p><strong class="data-status">问卷统计</strong></div><div class="profile-dots"><i></i><i></i><i></i><i></i><small>样本量待补充</small></div></article><article class="story-step" data-story-step="2"><span class="story-index">03</span><div><p class="kicker ink">观看场景</p><h3>刷到就看，还是在碎片时间看？</h3><p>无固定场景、刷到就看占 64.29%；通勤排队等碎片时间和睡前放松场景各占 50%。有效样本量待补充。</p><div class="genre-switcher" role="group" aria-label="短剧类型"><button class="genre-chip is-selected" type="button" data-genre="古装">古装</button><button class="genre-chip" type="button" data-genre="都市爱情">都市爱情</button><button class="genre-chip" type="button" data-genre="悬疑">悬疑</button><button class="genre-chip" type="button" data-genre="奇幻">奇幻</button></div><div class="genre-result" id="genreResult">古装：正式问卷类型偏好数据待补充</div></div></article><article class="story-step" data-story-step="3"><span class="story-index">04</span><div><p class="kicker ink">类型偏好与习惯</p><h3>短集、连播与“再看一集”</h3><p>不同类型的偏好比例、连续观看原因和人均每日时长，需要与问卷原始数据和可靠平台资料逐项核对。</p><strong class="data-status">类型与时长待核实</strong></div><div class="story-reveal-line"><span>滑动后揭示</span><b>→</b></div></article></div><nav class="story-nav" aria-label="第一部分阅读进度"><button class="is-active" data-story-nav="0" type="button">01</button><button data-story-nav="1" type="button">02</button><button data-story-nav="2" type="button">03</button><button data-story-nav="3" type="button">04</button></nav></section>`
document.querySelector('.chapter-intro')?.after(firstPart)
const revealFallback = () => document.querySelectorAll('[data-reveal]').forEach((scene) => { scene.classList.add('is-visible'); scene.style.opacity = '1'; scene.style.transform = 'none' })
window.addEventListener('error', revealFallback)
window.addEventListener('unhandledrejection', revealFallback)

// 新闻结构与问卷呈现：只替换文字和数据，不改变既有交互或视觉结构。
const setText = (selector, value) => { const node = document.querySelector(selector); if (!node) return; if (node.matches('.source-chip')) { const dot = node.querySelector('.source-dot'); node.textContent = ''; if (dot) node.append(dot); node.append(document.createTextNode(value)); } else node.textContent = value }
setText('.industry .section-label span:first-child', '内容生产')
setText('.industry .section-label span:last-child', '从网文 IP 到平台分发')
setText('.industry .industry-copy .kicker', '内容生产')
setText('.industry .industry-copy h2', '从网文 IP 到平台分发')
setText('.industry .industry-copy > p:not(.kicker)', '产业链由网文 IP、剧本加工、AI 生成、后期制作和平台分发组成；本页先呈现流程关系，不把未核验的成本、周期和收益写成事实。')
setText('.industry .industry-evidence span', '环节说明')
setText('.industry .industry-evidence strong', '流程记录')
setText('.evidence .section-label span:first-child', '观看之后')
setText('.evidence .section-label span:last-child', '观看体验与行业问题')
setText('.comparison .section-label span:first-child', '内容生产')
setText('.comparison .section-label span:last-child', '真人短剧与 AI 漫剧')
setText('.comparison .comparison-grid .kicker', '同一条赛道，不同的生产方式')
setText('.comparison .comparison-grid h2', '同一条赛道，\n不同的生产方式')
setText('.comparison .comparison-grid .body-copy', '真人短剧依靠演员、现场拍摄和后期制作完成；AI 漫剧则更多使用生成式工具参与画面、配音和剪辑。两种方式的具体成本和周期存在差异，但需要结合具体作品和制作团队判断。')
const comparisonTable = document.querySelector('.comparison-table')
if (comparisonTable) comparisonTable.innerHTML = '<p class="comparison-summary">真人短剧：演员、导演、摄影、场务与后期协同完成现场拍摄。<br /><br />AI 漫剧：网文 IP 经剧本加工后，由生成式工具参与画面、配音和剪辑，再经过人工筛选与后期制作。<br /><br />这里呈现的是生产方式差异，不把缺少具体样本支持的成本数字写成结论。</p>'
const evidenceCards = document.querySelectorAll('.evidence-grid article')
if (evidenceCards[0]) { evidenceCards[0].querySelector('.kicker').textContent = '观看记忆'; evidenceCards[0].querySelector('h3').textContent = '观看之后，我们记住了什么？'; evidenceCards[0].querySelector('p:last-child').textContent = '39.29% 记得核心反转和爽点，但细节容易模糊；35.71% 只留下情绪感受，很快忘记大部分剧情细节；17.86% 看完后很难回忆人物，只记得当时的情绪；7.14% 能完整复述主线、人物关系和关键伏笔。' }
if (evidenceCards[1]) { evidenceCards[1].querySelector('.kicker').textContent = '同质化与技术缺陷'; evidenceCards[1].querySelector('h3').textContent = 'AI 生成带来了哪些观看障碍？'; evidenceCards[1].querySelector('p:last-child').textContent = '53.57% 认为模板化、套路化是行业普遍问题；67.86% 提到表情僵硬、动作违和和 AI 感；50% 提到透视或人物绘制 Bug；42.86% 提到 AI 配音语调平直；35.71% 认为剧情为爽感强行闭环；28.57% 提到广告或弹窗打断节奏；25% 认为分镜粗糙、衔接生硬。' }
if (evidenceCards[2]) { evidenceCards[2].querySelector('.kicker').textContent = '行业态度与边界'; evidenceCards[2].querySelector('h3').textContent = '效率提高之后，创作边界在哪里？'; evidenceCards[2].querySelector('p:last-child').textContent = '42.86% 看好 AI 漫剧，42.86% 持中立态度，3.57% 不太看好，10.71% 没有持续关注意愿。67.86% 希望完善版权审核和授权机制，67.86% 希望提升画面、配音与动作质量；50% 希望鼓励原创、减少流水线剧本，50% 希望约束低俗和价值观偏颇内容，28.57% 赞成建立内容分级。' }
const memoryData = [['核心反转和爽点', 39.29], ['只留下情绪感受', 35.71], ['只记得当时情绪', 17.86], ['完整复述主线与伏笔', 7.14]]
const defectData = [['表情、动作与 AI 感', 67.86], ['透视与人物绘制 Bug', 50], ['AI 配音缺少起伏', 42.86], ['剧情强行闭环', 35.71], ['广告或弹窗打断', 28.57], ['分镜与衔接生硬', 25]]
const attitudeData = [['看好发展', 42.86], ['持中立态度', 42.86], ['不太看好', 3.57], ['没有持续关注意愿', 10.71]]
if (evidenceCards[0]) evidenceCards[0].insertAdjacentHTML('beforeend', makeDonut(memoryData, '记忆'))
if (evidenceCards[1]) evidenceCards[1].insertAdjacentHTML('beforeend', `<p class="survey-lead">在本次调查中，受访者主要提到：</p>${makeBars(defectData)}`)
if (evidenceCards[2]) evidenceCards[2].insertAdjacentHTML('beforeend', `<p class="survey-lead">行业态度：</p>${makeDonut(attitudeData, '态度')}<p class="survey-lead">需要改进：</p><p class="improvement-copy">完善版权审核和网文 IP 授权 67.86%；提升画面、配音、动作质量 67.86%；鼓励原创、减少模板化 50%；约束低俗、狗血和价值观偏颇内容 50%。</p>`)
setText('.pulse .section-label span:first-child', '观看现象')
setText('.pulse .section-label span:last-child', '观看频率结构 · 项目组问卷统计')
setText('.pulse .pulse-layout .kicker', '问卷中的观看频率')
setText('.pulse .pulse-layout h2', '观看进入日常，\n频率各不相同。')
setText('.pulse .body-copy', '以下百分比来自项目组提供的问卷统计，仅用于呈现本组样本的观看结构，不代表平台总体用户。')
setText('.pulse .source-chip', '项目组问卷统计 · 样本口径见原始问卷')
setText('.chapter-intro .section-label span:first-child', '观看现象')
setText('.chapter-intro .section-label span:last-child', '红果 AI 漫剧如何进入日常观看')
setText('.chapter-intro .lede', `${MOCK_DATA.intro} ${MOCK_DATA.source}`)
setText('.chapter-end .kicker', '三部分新闻结构 / 报道正文')
setText('.chapter-end h2', 'AI 漫剧带来的不只是更快的生产方式，\n也是一场关于观看、原创和内容边界的讨论。')
setText('.chapter-nav span:nth-child(1)', '01 观看现象')
setText('.chapter-nav span:nth-child(2)', '02 生产逻辑')
setText('.chapter-nav span:nth-child(3)', '03 观看之后')
setText('.footer span:last-child', 'AI 漫剧融合新闻 H5')
const chartColors = ['#cf3149', '#7e2741', '#b86a78', '#d8a0a8', '#6a3b4d', '#e0c0a1']

// 根据反馈移除会造成误解的重复区块、比较占位区块和采访占位页；不改变主视觉与已有交互逻辑。
document.querySelector('.signals')?.remove()
document.querySelector('.quote-scene')?.remove()
document.querySelector('.next-button')?.remove()
document.querySelector('.chapter-nav')?.remove()
document.querySelector('.poster-frame')?.remove()
setText('.first-part-story .section-label span:first-child', '观看现象')
setText('.first-part-story .story-intro h2', '谁在观看，\n又在何时观看？')
setText('.first-part-story .story-intro .lede', '先看问卷记录的观看频率、观看场景与题材偏好，再看观看之后留下的记忆和行业问题。')
setText('.first-part-story .story-step[data-story-step="0"] h3', '红果 AI 漫剧如何进入日常观看')
setText('.first-part-story .story-step[data-story-step="0"] p:not(.kicker)', '无固定场景、刷到就看占 64.29%；通勤、排队等碎片时间占 50%；睡前放松占 50%；学习、工作间隙摸鱼解压占 32.14%。')
setText('.first-part-story .story-step[data-story-step="0"] .data-status', '项目组问卷统计')
setText('.first-part-story .story-step[data-story-step="0"] .story-meter small', '观看场景分布')
setText('.first-part-story .story-step[data-story-step="1"] p:not(.kicker)', '每周观看 4 次及以上占 14.29%，每周 1—3 次占 25%，每月 1—3 次占 25%，仅零星观看占 17.86%，从未观看占 17.86%。')
setText('.first-part-story .story-step[data-story-step="1"] .profile-dots small', '项目组问卷统计')
setText('.first-part-story .story-step[data-story-step="2"] p:not(.kicker)', '无固定场景、刷到就看占 64.29%；通勤排队等碎片时间和睡前放松场景各占 50%。')
setText('.first-part-story .story-step[data-story-step="2"] .genre-result', '逆袭爽文 64.29% · 都市职场 60.71% · 古风言情 53.57% · 悬疑探案 42.86% · 玄幻奇幻 32.14% · 家庭伦理 10.71%')
setText('.first-part-story .story-step[data-story-step="3"] .data-status', '题材偏好统计')
document.querySelectorAll('.evidence-grid article').forEach((card, index) => { card.dataset.reveal = ''; card.style.transitionDelay = `${index * 120}ms` })

// 新闻阅读顺序：第一部分四个信息节点，第二部分生产方式，第三部分观看之后。
function makeDonut (segments, centerLabel) {
  const total = segments.reduce((sum, item) => sum + item[1], 0)
  let cursor = 0
  const stops = segments.map((item, index) => { const start = cursor; cursor += item[1] / total * 100; return `${chartColors[index % chartColors.length]} ${start}% ${cursor}%` }).join(', ')
  return `<div class="donut-wrap"><div class="donut-chart" style="background:conic-gradient(${stops})"><span>${centerLabel}</span></div><div class="chart-legend">${segments.map((item, index) => `<span><i style="background:${chartColors[index % chartColors.length]}"></i>${item[0]} · ${item[1]}%</span>`).join('')}</div></div>`
}
function makeBars (segments) { return `<div class="bar-chart">${segments.map((item, index) => `<div class="bar-row"><span>${item[0]}</span><div><i style="width:${item[1]}%;background:${chartColors[index % chartColors.length]}"></i></div><b>${item[1]}%</b></div>`).join('')}</div>` }
const frequencyData = [['每周 4 次及以上', 14.29], ['每周 1—3 次', 25], ['每月 1—3 次', 25], ['仅零星观看过', 17.86], ['从未观看过', 17.86]]
const sceneData = [['刷到就看', 64.29], ['通勤、排队等碎片时间', 50], ['睡前放松', 50], ['学习、工作间隙摸鱼解压', 32.14], ['专门留出时间连续追更', 14.29], ['和朋友家人一起观看、讨论剧情', 7.14]]
const topicData = [['逆袭爽文类', 64.29], ['现代都市、职场、豪门恩怨', 60.71], ['古风言情、古言权谋', 53.57], ['悬疑、复仇、探案', 42.86], ['玄幻、修仙、奇幻', 32.14], ['家庭伦理、婆媳亲子', 10.71]]
const firstSteps = [...document.querySelectorAll('.first-part-story .story-step')]
document.querySelector('.chapter-stamp')?.remove()
if (firstSteps[0]) {
  firstSteps[0].querySelector('.story-index').textContent = '观看频率'
  firstSteps[0].querySelector('.kicker').textContent = '谁在看 AI 漫剧？'
  firstSteps[0].querySelector('h3').textContent = '观看频率如何分布？'
  firstSteps[0].querySelector('p:not(.kicker)').textContent = '本次问卷显示，观看频率从高频到零星都有分布。以下数据只反映 28 位受访者的观看情况。'
  firstSteps[0].querySelector('.story-meter').innerHTML = makeDonut(frequencyData, '28份')
}
if (firstSteps[1]) {
  firstSteps[1].querySelector('.story-index').textContent = '观看场景'
  firstSteps[1].querySelector('.kicker').textContent = '刷到就看，还是在碎片时间看？'
  firstSteps[1].querySelector('h3').textContent = '观看场景进入日常'
  firstSteps[1].querySelector('p:not(.kicker)').textContent = '无固定场景、刷到就看占 64.29%；通勤排队等碎片时间和睡前放松各占 50%。'
  firstSteps[1].querySelector('.profile-dots').outerHTML = makeBars(sceneData)
}
if (firstSteps[2]) {
  firstSteps[2].querySelector('.story-index').textContent = '题材偏好'
  firstSteps[2].querySelector('.kicker').textContent = '观众更容易被什么类型吸引？'
  firstSteps[2].querySelector('h3').textContent = '爽点之外，什么题材更容易被看见？'
  firstSteps[2].querySelector('p:not(.kicker)').textContent = '逆袭爽文、现代都市和古风言情位居前列；不同题材的偏好比例来自本次问卷。'
  firstSteps[2].querySelector('.genre-switcher')?.remove()
  firstSteps[2].querySelector('.genre-result').outerHTML = makeBars(topicData)
}
if (firstSteps[3]) {
  firstSteps[3].querySelector('.story-index').textContent = '连续观看'
  firstSteps[3].querySelector('.kicker').textContent = '为什么看完一集，还会继续点开下一集？'
  firstSteps[3].querySelector('h3').textContent = '短集、连播与“再看一集”'
  firstSteps[3].querySelector('p:not(.kicker)').textContent = '短集内容降低开始观看的门槛；连续播放减少主动选择；反转、爽点和悬念推动继续观看。本次问卷只能说明受访者的观看体验，不能直接证明 AI 漫剧造成了注意力损害。'
  firstSteps[3].querySelector('.data-status').textContent = '观看行为说明'
  firstSteps[3].querySelector('.story-reveal-line').textContent = '滑动继续阅读 →'
}
const firstSource = document.createElement('p')
firstSource.className = 'source-chip survey-source'
firstSource.innerHTML = `<span class="source-dot"></span>${MOCK_DATA.source}`
document.querySelector('.first-part-story .story-intro')?.append(firstSource)
document.querySelector('.pulse')?.remove()
document.querySelector('.time-tool')?.remove()

const enhancement = document.createElement('style')
enhancement.textContent = `.hero-subtitle{position:relative;z-index:8;max-width:650px;margin:1.8rem 0 0;color:var(--paper);font:1.25rem/1.6 var(--serif);letter-spacing:.04em}.top-note{color:#fff;font:.62rem var(--mono);letter-spacing:.08em}.poster-frame{display:none}.opening-copy{max-width:780px;margin-right:0;z-index:8}.cover-wall{position:absolute;inset:0;z-index:2;perspective:1200px;overflow:hidden;touch-action:pan-y}.cover-card{position:absolute;left:50%;top:51%;width:clamp(112px,12vw,176px);height:clamp(210px,30vh,320px);border:1px solid rgba(241,234,220,.35);color:var(--paper);padding:1rem .8rem;text-align:left;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(155deg,#731d36,#180b12 68%);box-shadow:0 18px 40px #0008;transform:translate(-50%,-50%) translateX(var(--x)) translateZ(var(--z)) rotateY(var(--ry)) rotateZ(var(--rz));transition:filter .35s,opacity .35s,transform .35s;cursor:grab;user-select:none}.cover-card:before{content:'';position:absolute;inset:13% 12% 25%;background:radial-gradient(circle at 58% 28%,#cf3149aa,transparent 28%),linear-gradient(160deg,#d3a07a33,#12080d 72%);mix-blend-mode:screen}.cover-card span,.cover-card strong,.cover-card i{position:relative;z-index:1}.cover-card span{font:.55rem var(--mono);letter-spacing:.08em}.cover-card strong{font:600 1.15rem/1.1 var(--serif);letter-spacing:-.05em}.cover-card i{font:.5rem var(--mono);font-style:normal;color:#f1eadcaa}.cover-card.is-active{filter:none;opacity:1;transform:translate(-50%,-50%) translateX(var(--x)) translateZ(180px) rotateY(0deg) rotateZ(0deg);border-color:var(--red);box-shadow:0 22px 70px #cf314955}.cover-card:not(.is-active){filter:saturate(.55) brightness(.5);opacity:.68}.cover-card.cover-a{--x:-42vw;--z:-260px;--ry:28deg;--rz:-8deg}.cover-card.cover-b{--x:-29vw;--z:-120px;--ry:20deg;--rz:-5deg}.cover-card.cover-c{--x:-16vw;--z:-40px;--ry:11deg;--rz:-2deg}.cover-card.cover-d{--x:0vw;--z:180px;--ry:0deg;--rz:0deg}.cover-card.cover-e{--x:16vw;--z:-40px;--ry:-11deg;--rz:2deg}.cover-card.cover-f{--x:29vw;--z:-120px;--ry:-20deg;--rz:5deg}.cover-card.cover-g{--x:42vw;--z:-260px;--ry:-28deg;--rz:8deg}.cover-card.cover-h{--x:-49vw;--z:-360px;--ry:35deg;--rz:-11deg}.cover-card.cover-i{--x:49vw;--z:-360px;--ry:-35deg;--rz:11deg}.time-tool{min-height:auto;padding:7rem 8vw 8rem}.time-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:9vw;max-width:1100px;margin:8vh auto 0;align-items:center}.time-grid h2{font-size:clamp(3rem,7vw,7rem)}.time-note{max-width:420px;color:var(--dim);font:.78rem/1.8 var(--mono)}.time-controls label{display:grid;gap:.75rem;margin:1.5rem 0;color:var(--paper);font:.8rem var(--mono)}.time-controls output{color:var(--red);font-size:1.5rem}.time-controls input{width:100%;accent-color:var(--red)}.time-results{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;margin-top:2.5rem;background:var(--line)}.time-results>div{min-height:130px;padding:1.2rem;background:rgba(22,12,17,.45);display:flex;flex-direction:column;justify-content:space-between}.time-results strong{font:600 clamp(2rem,4vw,4rem) var(--serif);color:var(--paper)}.time-results span{color:var(--dim);font:.58rem var(--mono)}.time-results .day-result{grid-column:1/-1;min-height:90px}.time-results .day-result strong{color:var(--red)}@keyframes scan{0%{transform:translateY(-20px);opacity:0}25%,75%{opacity:1}100%{transform:translateY(130px);opacity:0}}@media(max-width:720px){.cover-wall{inset:10% 0 20%;perspective:none}.cover-card{top:52%;width:118px;height:220px}.cover-card.cover-a{--x:-245px;--z:0px;--ry:0deg;--rz:-8deg}.cover-card.cover-b{--x:-122px;--z:0px;--ry:0deg;--rz:-4deg}.cover-card.cover-c{--x:0px;--z:120px;--ry:0deg;--rz:0deg}.cover-card.cover-d{--x:122px;--z:0px;--ry:0deg;--rz:4deg}.cover-card.cover-e{--x:245px;--z:0px;--ry:0deg;--rz:8deg}.cover-card.cover-f,.cover-card.cover-g,.cover-card.cover-h,.cover-card.cover-i{display:none}.opening-copy{width:82vw;margin-top:-20vh}.hero-subtitle{font-size:1rem}.time-grid{display:block;margin-top:6vh}.time-results{grid-template-columns:1fr 1fr}.time-results>div{min-height:105px}.time-results>div:nth-child(3){grid-column:1/-1}.time-results .day-result{grid-column:1/-1}.top-note{display:none}}`
document.head.append(enhancement)
document.querySelector('.chapter-intro')?.setAttribute('id', 'chapter-01')
const openingCopy = document.querySelector('.opening-copy')
if (openingCopy) {
  const cta = document.createElement('button')
  cta.className = 'start-journey'
  cta.id = 'startJourney'
  cta.type = 'button'
  cta.innerHTML = '开启短剧之旅 <span aria-hidden="true">→</span>'
  openingCopy.append(cta)
}
const openingMeta = document.querySelector('.opening-meta')
if (openingMeta) {
  const line = openingMeta.querySelector('.scroll-line')
  line?.remove()
  const position = document.createElement('span')
  position.className = 'cover-position'
  position.setAttribute('aria-hidden', 'true')
  position.innerHTML = '<span id="coverPositionFill"></span>'
  const label = document.createElement('span')
  label.id = 'coverPositionLabel'
  label.textContent = '封面浏览 01 / 24'
  openingMeta.replaceChildren(openingMeta.firstElementChild, position, label)
}
const layoutRules = MOCK_DATA.covers.map((_, index) => { const x = (index - 8.5) * 8.5; const z = -Math.abs(index - 8.5) * 42; const ry = (8.5 - index) * 3.5; const rz = (8.5 - index) * 0.8; return `.cover-${index}{--x:${x}vw;--z:${z}px;--ry:${ry}deg;--rz:${rz}deg}` }).join('')
const enhancement2 = document.createElement('style')
enhancement2.textContent = `.cover-card{--drag:0px}.cover-card{transform:translate(-50%,-50%) translateX(calc(var(--x) + var(--drag))) translateZ(var(--z)) rotateY(var(--ry)) rotateZ(var(--rz))}.cover-card.is-active{transform:translate(-50%,-50%) translateX(calc(var(--x) + var(--drag))) translateZ(180px) rotateY(0deg) rotateZ(0deg)}.industry{padding:8rem 8vw;background:var(--paper);color:var(--ink)}.industry-layout{display:grid;grid-template-columns:.7fr 1.3fr;gap:8vw;max-width:1200px;margin:10vh auto 0;align-items:center}.industry-copy h2,.comparison h2{font-size:clamp(3rem,7vw,7rem)}.industry-copy>p:not(.kicker){max-width:440px;color:#5a4f4c;line-height:1.8}.industry-stage{border-left:1px solid #160c1133;padding-left:3vw}.industry-rail{display:grid;grid-template-columns:repeat(5,1fr);gap:.5rem;align-items:stretch}.industry-node{min-height:150px;border:1px solid #160c1133;background:#f1eadc;color:var(--ink);padding:.8rem;text-align:left;display:flex;flex-direction:column;justify-content:space-between;transition:transform .35s,background .35s,color .35s,opacity .35s}.industry-node span{font:.6rem var(--mono);color:var(--red)}.industry-node strong{font:600 1.2rem var(--serif)}.industry-node small{font:.62rem var(--mono);color:#786b66}.industry-node.is-active{transform:translateY(-14px) scale(1.04);background:var(--wine);color:var(--paper);box-shadow:0 18px 35px #160c1133}.industry-node.is-active small{color:var(--dim)}.industry-controls{display:flex;justify-content:space-between;align-items:center;margin:2rem 0 1rem;font:.65rem var(--mono)}.industry-controls button{border:1px solid #160c1144;background:transparent;padding:.6rem .8rem;color:var(--ink)}.industry-controls button:hover,.industry-controls button:focus-visible{background:var(--red);color:var(--paper)}.industry-evidence{padding:1.2rem;border-top:1px solid #160c1133;background:#fff8;transition:opacity .25s,transform .25s}.industry-evidence span{font:.6rem var(--mono);color:#786b66}.industry-evidence strong{margin-left:.8rem;color:var(--red);font:.7rem var(--mono)}.industry-evidence p{margin:.65rem 0 0;color:#5a4f4c;line-height:1.7}.comparison{padding:8rem 8vw}.comparison-grid{display:grid;grid-template-columns:.75fr 1.25fr;gap:8vw;max-width:1200px;margin:10vh auto 0}.comparison-table{border-top:1px solid #160c1133}.comparison-row{display:grid;grid-template-columns:1fr 1.2fr 1.2fr;gap:1rem;padding:1.2rem 0;border-bottom:1px solid #160c1133}.comparison-row b{font:600 1rem var(--serif)}.comparison-row span,.comparison-row small{font:.7rem/1.6 var(--mono);color:#5a4f4c}.comparison-row small{grid-column:2/-1;color:var(--red)}.evidence{padding:7rem 8vw;background:var(--deep)}.evidence-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;max-width:1100px;margin:8vh auto 0}.evidence-grid article{padding:1.6rem;border:1px solid var(--line);min-height:220px}.evidence-grid h3{margin:0 0 1rem;font:600 1.5rem var(--serif)}.evidence-grid p:last-child{color:var(--dim);line-height:1.8}.cover-card:not(.is-active){transition:filter .25s,opacity .25s,transform .25s}.cover-card{will-change:transform}.industry-evidence.is-changing{opacity:0;transform:translateY(8px)}@media(max-width:720px){.cover-card{transform:translate(-50%,-50%) translateX(calc(var(--mobile-x) + var(--drag))) translateZ(0) rotateZ(var(--mobile-rz))}.cover-card.is-active{transform:translate(-50%,-50%) translateX(calc(var(--mobile-x) + var(--drag))) scale(1.08) rotateZ(0deg)}.cover-card.cover-0{--mobile-x:-360px;--mobile-rz:-8deg}.cover-card.cover-1{--mobile-x:-270px;--mobile-rz:-7deg}.cover-card.cover-2{--mobile-x:-180px;--mobile-rz:-5deg}.cover-card.cover-3{--mobile-x:-90px;--mobile-rz:-3deg}.cover-card.cover-4{--mobile-x:0px;--mobile-rz:0deg}.cover-card.cover-5{--mobile-x:90px;--mobile-rz:3deg}.cover-card.cover-6{--mobile-x:180px;--mobile-rz:5deg}.cover-card.cover-7{--mobile-x:270px;--mobile-rz:7deg}.cover-card.cover-8{--mobile-x:360px;--mobile-rz:8deg}.cover-card:nth-child(n+10){display:none}.industry{padding:5rem 7vw}.industry-layout,.comparison-grid{display:block;margin-top:7vh}.industry-stage{border-left:0;padding-left:0;margin-top:4rem}.industry-rail{display:flex;overflow:auto;scroll-snap-type:x mandatory;padding:1rem 0}.industry-node{min-width:150px;scroll-snap-align:center}.industry-node.is-active{transform:translateY(-8px) scale(1.02)}.comparison-table{margin-top:3rem}.comparison-row{grid-template-columns:1fr 1fr;gap:.6rem}.comparison-row small{grid-column:1/-1}.evidence{padding:5rem 7vw}.evidence-grid{grid-template-columns:1fr;margin-top:5vh}.time-tool{padding-top:5rem}}${layoutRules}`
document.head.append(enhancement2)
const orbitRules = MOCK_DATA.covers.map((_, index) => { const angle = (index / MOCK_DATA.covers.length) * Math.PI * 2 - Math.PI / 2; const x = Math.round(Math.cos(angle) * 46); const y = Math.round(Math.sin(angle) * 34); const z = Math.round(Math.cos(angle) * 300 - 360); const ry = Math.round((angle * 180 / Math.PI) + 90); const depth = Math.max(1, Math.round((z + 660) / 20)); return `.cover-${index}{--orbit-x:${x}vw;--orbit-y:${y}vh;--orbit-z:${z}px;--orbit-ry:${ry}deg;z-index:${depth}}` }).join('')
const orbitStyle = document.createElement('style')
orbitStyle.textContent = `.cover-wall{--view-y:0deg;--view-x:0deg;transform:rotateY(var(--view-y)) rotateX(var(--view-x));transform-style:preserve-3d;transition:transform .5s cubic-bezier(.2,.75,.25,1)}.cover-card{transform:translate(-50%,-50%) translate3d(var(--orbit-x),var(--orbit-y),var(--orbit-z)) rotateY(var(--orbit-ry)) rotateZ(var(--rz));opacity:1;filter:saturate(.9) brightness(.86)}.cover-card.is-active{transform:translate(-50%,-50%) translate3d(var(--orbit-x),var(--orbit-y),calc(var(--orbit-z) + 180px)) rotateY(0deg) rotateZ(0deg);filter:none;opacity:1}.cover-card:nth-child(4n+1),.cover-card:nth-child(4n+2){filter:saturate(.85) brightness(.72)}.opening.is-launching .cover-wall{transform:rotateY(var(--view-y)) rotateX(var(--view-x)) scale(1.1) translateZ(180px)}.first-part-story{padding:8rem 8vw 6rem;background:var(--paper);color:var(--ink);min-height:190vh}.story-intro{max-width:900px;margin:10vh auto 18vh}.story-intro h2{font-size:clamp(3rem,8vw,8rem);line-height:.92}.story-intro .lede{max-width:520px;color:#5a4f4c;line-height:1.9}.story-steps{max-width:980px;margin:auto}.story-step{min-height:74vh;display:grid;grid-template-columns:70px 1fr 260px;gap:2rem;align-items:center;border-top:1px solid #160c1133;opacity:.18;transform:translateY(34px);transition:opacity .7s,transform .7s}.story-step.is-active{opacity:1;transform:none}.story-index{font:1rem var(--mono);color:var(--red)}.story-step h3{font:600 clamp(2rem,4vw,4.2rem) var(--serif);margin:.5rem 0 1rem}.story-step p:not(.kicker){max-width:560px;color:#5a4f4c;line-height:1.8}.data-status{display:inline-block;margin-top:1rem;color:var(--red);font:.65rem var(--mono);letter-spacing:.08em}.story-meter{height:150px;border-left:1px solid #160c1133;padding-left:1.2rem;display:flex;flex-direction:column;justify-content:flex-end;gap:.7rem}.story-meter span{display:block;height:6px;width:var(--meter);background:var(--red);opacity:.45}.story-meter b{font:4rem var(--serif);color:#160c1144}.story-meter small,.profile-dots small{font:.62rem var(--mono);color:#786b66}.profile-dots{height:150px;display:flex;align-items:center;justify-content:center;gap:.7rem;flex-wrap:wrap}.profile-dots i{display:block;width:34px;height:34px;border-radius:50%;border:1px solid var(--red);opacity:.55}.profile-dots i:nth-child(2){width:52px;height:52px}.profile-dots small{width:100%;text-align:center}.genre-switcher{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1.3rem}.genre-chip{border:1px solid #160c1144;background:transparent;padding:.65rem .8rem;color:var(--ink);font:.65rem var(--mono);cursor:pointer}.genre-chip.is-selected,.genre-chip:hover,.genre-chip:focus-visible{background:var(--wine);color:var(--paper)}.genre-result{margin-top:1rem;padding-top:1rem;border-top:1px solid #160c1133;font:.7rem/1.6 var(--mono);color:var(--red)}.story-reveal-line{align-self:end;border-top:1px solid #160c1133;padding-top:1rem;font:.65rem var(--mono);color:#786b66}.story-reveal-line b{display:block;font:3rem var(--serif);color:var(--red)}.story-nav{position:sticky;bottom:1.5rem;z-index:12;display:flex;gap:.4rem;justify-content:center}.story-nav button{width:2rem;height:2rem;border:1px solid #160c1144;background:#f1eadcee;color:var(--ink);font:.65rem var(--mono);cursor:pointer}.story-nav button.is-active{background:var(--red);color:var(--paper)}@media(max-width:720px){.cover-card{transform:translate(-50%,-50%) translate3d(var(--orbit-x),var(--orbit-y),var(--orbit-z)) rotateZ(var(--orbit-rz,0deg));}.cover-card.is-active{transform:translate(-50%,-50%) translate3d(var(--orbit-x),var(--orbit-y),120px) scale(1.08) rotateZ(0deg)}.cover-card:nth-child(n+13){display:none}.first-part-story{padding:5rem 7vw 4rem;min-height:170vh}.story-intro{margin:7vh auto 12vh}.story-step{min-height:70vh;display:block;padding:5rem 0}.story-index{display:block;margin-bottom:1rem}.story-step h3{font-size:clamp(2rem,11vw,3.5rem)}.story-meter,.profile-dots,.story-reveal-line{margin-top:2rem;height:auto;min-height:90px}.story-nav{bottom:1rem}}@media(prefers-reduced-motion:reduce){.cover-wall,.cover-card,.story-step{transition-duration:.01ms!important}}${orbitRules}`
document.head.append(orbitStyle)
const homepagePolish = document.createElement('style')
homepagePolish.textContent = `.opening:before{content:'';position:absolute;inset:0;z-index:7;pointer-events:none;background:radial-gradient(ellipse at center,rgba(12,5,9,.94) 0 24%,rgba(12,5,9,.68) 43%,rgba(12,5,9,.18) 68%,transparent 84%),linear-gradient(90deg,rgba(12,5,9,.42),transparent 30%,transparent 70%,rgba(12,5,9,.42))}.opening-copy{pointer-events:none;text-align:center;max-width:820px}.opening-copy .start-journey{pointer-events:auto}.start-journey{margin:2rem auto 0;border:1px solid #f1eadc99;background:#f1eadc;color:#160c11;padding:.95rem 1.35rem;font:.68rem var(--mono);letter-spacing:.08em;text-transform:uppercase;cursor:pointer;box-shadow:0 0 0 rgba(207,49,73,0);transition:transform .35s,box-shadow .35s,background .35s}.start-journey span{display:inline-block;margin-left:.65rem;font-size:1rem;transition:transform .35s}.start-journey:hover,.start-journey:focus-visible{background:var(--red);color:var(--paper);box-shadow:0 0 34px #cf314966;transform:translateY(-3px)}.start-journey:hover span,.start-journey:focus-visible span{transform:translateX(5px)}.cover-position{display:block;width:clamp(90px,14vw,190px);height:2px;background:#f1eadc44;overflow:hidden}.cover-position span{display:block;width:0;height:100%;background:var(--red);transition:width .35s ease}.opening.is-launching .cover-card{transform:translate(-50%,-50%) translateX(calc(var(--x) + var(--launch-x))) translateZ(520px) scale(1.12) rotateY(0deg);opacity:.12;filter:blur(1px)}.opening.is-launching .cover-wall{transform:scale(1.08) translateZ(180px);transition:transform .72s cubic-bezier(.22,.78,.2,1)}.opening.is-launching .opening-copy{transform:scale(1.04);transition:transform .72s cubic-bezier(.22,.78,.2,1)}@media(max-width:720px){.start-journey{margin-top:1.4rem}.cover-position{width:76px}}@media(prefers-reduced-motion:reduce){.start-journey,.cover-card,.opening-copy,.opening.is-launching .cover-wall{transition-duration:.01ms!important}}`
document.head.append(homepagePolish)
const clarityRules = MOCK_DATA.covers.map((_, index) => { const angle = (index / MOCK_DATA.covers.length) * Math.PI * 2 - Math.PI / 2; const z = Math.cos(angle) * 300 - 360; const tone = z > -230 ? '1.12' : z < -500 ? '.76' : '.94'; const saturation = z > -230 ? '1.2' : z < -500 ? '.9' : '1.08'; return `.opening .cover-${index}{filter:saturate(${saturation}) contrast(1.12) brightness(${tone});opacity:${z < -500 ? '.78' : '.96'}}` }).join('')
const clarityStyle = document.createElement('style')
clarityStyle.textContent = `.opening .cover-card{opacity:.96;filter:saturate(1.12) contrast(1.12) brightness(1.02);backface-visibility:hidden}.opening .cover-card.is-active{opacity:1;filter:saturate(1.25) contrast(1.16) brightness(1.16);box-shadow:0 24px 78px #cf314977}.opening.is-launching .cover-card{opacity:.12;filter:blur(1px) brightness(.8)}@media(min-width:721px){.opening .cover-card{width:clamp(130px,13vw,200px);height:clamp(230px,32vh,340px)}}${clarityRules}`
document.head.append(clarityStyle)
const readabilityStyle = document.createElement('style')
readabilityStyle.textContent = `.opening:before{background:radial-gradient(ellipse at center,rgba(18,8,13,.68) 0 22%,rgba(18,8,13,.38) 43%,rgba(18,8,13,.08) 70%,transparent 86%),linear-gradient(90deg,rgba(18,8,13,.18),transparent 28%,transparent 72%,rgba(18,8,13,.18))}.opening{background:radial-gradient(circle at 58% 44%,rgba(145,36,61,.82),transparent 34%),linear-gradient(125deg,#26121b 0%,#641d31 55%,#241019 100%)}.opening-copy h1,.opening-copy .hero-subtitle,.opening-copy .dek{ text-shadow:0 3px 22px rgba(0,0,0,.45)}.opening .cover-card{filter:saturate(1.18) contrast(1.12) brightness(1.16);opacity:1}.opening .cover-card.is-active{filter:saturate(1.28) contrast(1.18) brightness(1.24)}.comparison-summary{margin:0;color:#5a4f4c;font:1rem/1.9 var(--serif)}.survey-source{display:flex;margin-top:1.2rem;max-width:720px}.donut-wrap{display:grid;grid-template-columns:minmax(130px,180px) 1fr;gap:1.2rem;align-items:center;margin-top:1.4rem}.donut-chart{width:clamp(130px,16vw,190px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center}.donut-chart:after{content:'';position:absolute}.donut-chart span{display:grid;place-items:center;width:58%;height:58%;border-radius:50%;background:var(--paper);color:var(--wine);font:.7rem var(--mono);text-align:center}.chart-legend{display:grid;gap:.45rem;color:#786b66;font:.62rem/1.4 var(--mono)}.chart-legend span{display:flex;align-items:center;gap:.4rem}.chart-legend i{width:8px;height:8px;border-radius:50%;display:inline-block}.bar-chart{display:grid;gap:.55rem;margin-top:1.2rem}.bar-row{display:grid;grid-template-columns:minmax(125px,1fr) 1.5fr 3.5rem;gap:.6rem;align-items:center;color:#786b66;font:.58rem/1.2 var(--mono)}.bar-row>div{height:7px;background:rgba(22,12,17,.12);overflow:hidden}.bar-row i{display:block;height:100%;border-radius:0 4px 4px 0}.bar-row b{color:var(--red);font:.65rem var(--mono);text-align:right}.evidence-grid article[data-reveal]{opacity:.12;transform:translateY(26px);transition:opacity .65s ease,transform .65s cubic-bezier(.2,.8,.2,1),background .35s,border-color .35s}.evidence-grid article[data-reveal].is-visible{opacity:1;transform:translateY(0)}.evidence-grid article[data-reveal].is-visible:hover,.evidence-grid article[data-reveal].is-visible:focus-within{background:rgba(207,49,73,.1);border-color:rgba(207,49,73,.7)}.evidence-grid .donut-wrap{grid-template-columns:120px 1fr}.evidence-grid .donut-chart{width:120px}.survey-lead{margin:.9rem 0 .2rem!important;color:var(--red)!important;font:.65rem var(--mono)!important}.improvement-copy{font:.7rem/1.7 var(--mono)!important}@media(max-width:720px){.donut-wrap{grid-template-columns:120px 1fr}.donut-chart{width:120px}.bar-row{grid-template-columns:1fr 1.15fr 3.2rem;font-size:.54rem}.evidence-grid .donut-wrap{grid-template-columns:105px 1fr}.evidence-grid .donut-chart{width:105px}}@media(prefers-reduced-motion:reduce){.evidence-grid article[data-reveal]{transition-duration:.01ms!important}}`
document.head.append(readabilityStyle)
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.16 })
document.querySelectorAll('[data-reveal]').forEach((scene) => observer.observe(scene))
document.querySelector('#opening').classList.add('is-visible')
const storySteps = [...document.querySelectorAll('.story-step')]
const storyNav = [...document.querySelectorAll('[data-story-nav]')]
const setStoryStep = (index) => { storySteps.forEach((step, stepIndex) => step.classList.toggle('is-active', stepIndex === index)); storyNav.forEach((item, navIndex) => item.classList.toggle('is-active', navIndex === index)) }
const storyObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setStoryStep(Number(entry.target.dataset.storyStep)) }), { threshold: .55 })
storySteps.forEach((step) => storyObserver.observe(step))
storyNav.forEach((item) => item.addEventListener('click', () => storySteps[Number(item.dataset.storyNav)]?.scrollIntoView({ behavior: 'smooth', block: 'center' })))
document.querySelectorAll('.genre-chip').forEach((chip) => chip.addEventListener('click', () => { document.querySelectorAll('.genre-chip').forEach((item) => item.classList.toggle('is-selected', item === chip)); document.querySelector('#genreResult').textContent = `${chip.dataset.genre}：类型偏好统计见原始问卷` }))
const progressBar = document.querySelector('#progressBar')
const updateProgress = () => { const max = document.documentElement.scrollHeight - window.innerHeight; progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%` }
window.addEventListener('scroll', updateProgress, { passive: true }); updateProgress()
document.querySelectorAll('.signal-card').forEach((card) => { const toggle = () => card.classList.toggle('expanded'); card.addEventListener('click', toggle); card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle() } }) })
const coverWall = document.querySelector('#coverWall')
const covers = [...coverWall.querySelectorAll('.cover-card')]
let viewStartX = null
coverWall.addEventListener('pointerdown', (event) => { viewStartX = event.clientX })
coverWall.addEventListener('pointermove', (event) => { if (viewStartX === null) return; const delta = event.clientX - viewStartX; const angle = Math.max(-12, Math.min(12, delta * .035)); coverWall.style.setProperty('--view-y', `${angle}deg`); coverWall.style.setProperty('--view-x', `${Math.max(-4, Math.min(4, -delta * .012))}deg`) })
coverWall.addEventListener('pointerup', () => { viewStartX = null })
coverWall.addEventListener('pointercancel', () => { viewStartX = null })
let coverIndex = 4
let dragStart = null
let lastPointer = 0
let dragDistance = 0
let dragVelocity = 0
let momentumFrame = 0
const coverPositionFill = document.querySelector('#coverPositionFill')
const coverPositionLabel = document.querySelector('#coverPositionLabel')
const setCover = (next) => { coverIndex = (next + covers.length) % covers.length; covers.forEach((cover, index) => cover.classList.toggle('is-active', index === coverIndex)); if (coverPositionFill) coverPositionFill.style.width = `${((coverIndex + 1) / covers.length) * 100}%`; if (coverPositionLabel) coverPositionLabel.textContent = `封面浏览 ${String(coverIndex + 1).padStart(2, '0')} / ${String(covers.length).padStart(2, '0')}` }
setCover(coverIndex)
const stepCover = (direction) => setCover(coverIndex + direction)
const clearDrag = () => covers.forEach((cover) => cover.style.setProperty('--drag', '0px'))
const releaseDrag = () => { if (dragStart === null) return; const direction = (dragVelocity || dragDistance) < 0 ? 1 : -1; const distance = Math.abs(dragDistance); cancelAnimationFrame(momentumFrame); let momentum = Math.min(180, distance + Math.abs(dragVelocity) * 8) * (direction === 1 ? -1 : 1); const animate = () => { momentum *= .86; covers.forEach((cover) => cover.style.setProperty('--drag', `${momentum}px`)); if (Math.abs(momentum) > 1) momentumFrame = requestAnimationFrame(animate); else { clearDrag(); if (distance > 28 || Math.abs(dragVelocity) > 1) stepCover(direction) } }; animate(); dragStart = null; dragDistance = 0; dragVelocity = 0 }
coverWall.addEventListener('pointerdown', (event) => { cancelAnimationFrame(momentumFrame); dragStart = lastPointer = event.clientX; dragDistance = 0; dragVelocity = 0; coverWall.setPointerCapture?.(event.pointerId) })
coverWall.addEventListener('pointermove', (event) => { if (dragStart === null) return; const delta = event.clientX - lastPointer; dragDistance = event.clientX - dragStart; dragVelocity = delta; lastPointer = event.clientX; covers.forEach((cover) => cover.style.setProperty('--drag', `${dragDistance * .45}px`)) })
coverWall.addEventListener('pointerup', releaseDrag)
coverWall.addEventListener('pointercancel', releaseDrag)
coverWall.addEventListener('touchstart', (event) => { dragStart = event.changedTouches[0].clientX }, { passive: true })
coverWall.addEventListener('touchend', (event) => { if (dragStart === null) return; dragDistance = event.changedTouches[0].clientX - dragStart; dragVelocity = dragDistance; releaseDrag() }, { passive: true })
covers.forEach((cover, index) => cover.addEventListener('click', () => setCover(index)))
const startJourney = document.querySelector('#startJourney')
startJourney?.addEventListener('click', () => {
  const opening = document.querySelector('#opening')
  covers.forEach((cover, index) => cover.style.setProperty('--launch-x', index % 2 ? '110vw' : '-110vw'))
  opening.classList.add('is-launching')
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 680
  window.setTimeout(() => document.querySelector('#chapter-01')?.scrollIntoView({ behavior: delay ? 'smooth' : 'auto', block: 'start' }), delay)
})
const hoursRange = document.querySelector('#hoursRange')
const daysRange = document.querySelector('#daysRange')
const updateTime = () => { const hours = Number(hoursRange.value); const days = Number(daysRange.value); const weekly = hours * days; const monthly = weekly * 4.3; const yearly = weekly * 52; document.querySelector('#hoursOutput').value = hours.toFixed(1); document.querySelector('#daysOutput').value = days; document.querySelector('#weeklyHours').textContent = weekly.toFixed(1); document.querySelector('#monthlyHours').textContent = monthly.toFixed(1); document.querySelector('#yearlyHours').textContent = yearly.toFixed(1); document.querySelector('#yearlyDays').textContent = (yearly / 24).toFixed(1) }
if (hoursRange && daysRange) { hoursRange.addEventListener('input', updateTime); daysRange.addEventListener('input', updateTime); updateTime() }
const industryNodes = [...document.querySelectorAll('.industry-node')]
const industryDetail = document.querySelector('#industryDetail')
const industryStep = document.querySelector('#industryStep')
const industryEvidence = document.querySelector('#industryEvidence')
let industryIndex = 0
const setIndustry = (next) => { industryIndex = (next + industryNodes.length) % industryNodes.length; industryNodes.forEach((node, index) => node.classList.toggle('is-active', index === industryIndex)); industryStep.textContent = `${String(industryIndex + 1).padStart(2, '0')} / ${String(industryNodes.length).padStart(2, '0')}`; industryEvidence.classList.add('is-changing'); window.setTimeout(() => { industryDetail.textContent = MOCK_DATA.industry[industryIndex][2]; industryEvidence.querySelector('p').textContent = MOCK_DATA.industry[industryIndex][2]; industryEvidence.classList.remove('is-changing') }, 180) }
industryNodes.forEach((node, index) => node.addEventListener('click', () => setIndustry(index)))
document.querySelector('#industryPrev').addEventListener('click', () => setIndustry(industryIndex - 1))
document.querySelector('#industryNext').addEventListener('click', () => setIndustry(industryIndex + 1))
document.querySelector('#nextChapter')?.addEventListener('click', () => { const nav = document.querySelector('.chapter-nav'); nav?.scrollIntoView({ behavior: 'smooth', block: 'center' }); nav?.classList.add('pulse-once'); window.setTimeout(() => nav?.classList.remove('pulse-once'), 900) })

