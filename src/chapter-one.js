// 第一章问卷按原始统计的 28 份样本展示。
const N = 28
const exactPct = n => Number((n * 100 / N).toFixed(2))
const pct = n => Math.round(n * 100 / N) + '%'
const questions = {
  frequency: {
    number: 1, type: '单选题',
    rows: [
      ['每周观看 4 次及以上', 4, '每周观看 4 次及以上。'],
      ['每周观看 1—3 次', 7, '每周观看 1—3 次。'],
      ['每月观看 1—3 次', 7, '每月观看 1—3 次。'],
      ['仅零星看过 1—2 次', 5, '仅零星看过 1—2 次。'],
      ['从未观看过红果 AI 漫剧', 5, '表示从未观看过红果平台内的 AI 漫剧。']
    ]
  },
  scenes: {
    number: 5, type: '多选题',
    rows: [
      ['随手刷到', 18, '无固定观看场景，在浏览内容时随机接触 AI 漫剧。', '无固定场景，随机刷到就观看'],
      ['通勤排队', 14, '在通勤、排队等零散时间内观看。', '通勤、排队等碎片化空隙'],
      ['睡前放松', 14, '将 AI 漫剧作为睡前的消遣方式。'],
      ['学习工作间隙', 9, '在学习或工作间隙观看，获得短暂放松。', '学习、工作间隙解压'],
      ['专门追更', 4, '专门留出时间连续观看。', '专门留出时间连续追更'],
      ['共同观看', 2, '与朋友或家人共同观看、讨论剧情。', '和朋友家人一起观看、讨论剧情']
    ]
  },
  genres: {
    number: 3, type: '多选题',
    rows: [
      ['逆袭爽文类', 18, '常见设定包括重生、身份反转、逆境翻盘等。', '逆袭爽文类（赘婿、重生、打脸）'],
      ['现代都市、职场、豪门恩怨', 17, '常围绕现代社会中的职场竞争、人际关系和身份差异展开。'],
      ['古风言情、古言权谋', 15, '以古代背景下的情感关系、身份冲突或权力博弈为主要元素。'],
      ['悬疑、复仇、探案', 12, '常通过谜团、线索、复仇动机或情节反转推进故事。'],
      ['玄幻、修仙、奇幻', 9, '通过超现实世界观、特殊能力和成长冒险构建故事。'],
      ['家庭伦理、婆媳亲子', 3, '主要围绕家庭关系、代际矛盾与亲情冲突展开。'],
      ['其他', 1, '问卷中选择了其他题材，未对具体类型作进一步归类。']
    ]
  }
}

const source = () => '<p class="chapter-source">数据来源：项目组问卷调查</p>'
const media = (provider, outlet, period, url) =>
  '<p class="chapter-source">数据提供方：' + provider + ' · 报道：<a href="' + url +
  '" target="_blank" rel="noopener noreferrer">' + outlet + ' ↗</a> · 统计时间：' + period + '</p>'

function bars(key) {
  const { rows, type } = questions[key]
  const first = rows[0]
  return '<div class="chapter-chart" data-question="' + key + '">' +
    '<p class="chart-note">' + (key === 'frequency' ? '观看频率分布' : '多选题，各项比例之和可超过100%') + ' · 点击项目查看说明</p>' +
    '<div class="chapter-bars">' + rows.map(([name, n, , full], i) =>
      '<button type="button" class="chapter-bar' + (i === 0 ? ' selected' : '') + '" aria-pressed="' + (i === 0) +
      '" data-option="' + i + '" data-count="' + n + '" data-exact-percent="' + exactPct(n) + '"><span class="bar-label">' +
      (full || name) + '</span><strong>' + pct(n) +
      '</strong><span class="bar-track"><span style="width:' + exactPct(n) + '%"></span></span></button>'
    ).join('') + '</div><div class="chapter-detail" aria-live="polite"><strong>' + (first[3] || first[0]) +
    ' · 约' + pct(first[1]) + '</strong><p>' + first[2] + '</p></div>' + source() + '</div>'
}

export function chapterOne() {
  return `
  <section class="news-divider ivory editorial-opener opener-one" id="viewing">
    <p class="news-kicker">01 / 观看现象 <span>FIELD NOTES · 01</span></p><span class="opener-index" aria-hidden="true">01</span>
    <div class="opener-heading"><h2>全民进入<br>“大红果”时代？</h2><p>AI 漫剧是如何进入我们的日常娱乐生活的？</p></div>
    <figure class="opener-visual opener-one-visual"><img src="./assets/drama-posters/poster-03.jpg" alt="虚构 AI 漫剧古风封面示意"><img src="./assets/drama-posters/poster-14.jpg" alt="虚构 AI 漫剧都市题材封面示意"><figcaption>虚构 AI 生成封面，仅作题材视觉示意</figcaption></figure>
  </section>
  <section class="news-panel ivory chapter-module" id="industry-phenomenon">
    <div class="news-pair"><div class="news-copy"><p class="news-kicker">行业现象</p><h2>那些突然刷屏的故事</h2>
      <div class="opening-lines"><p>“不烧心。”</p><p>“不急，先做。”</p><p>“上一世末日我被家人赶出房子……”</p></div>
      <p>这些台词，你是否也曾在社交平台上刷到过？</p>
      <p>随着 AI 生成技术不断发展，AI 漫剧成为短剧市场中受到关注的新兴内容形态。从网文小说到动态影像，一个个熟悉的故事正在以新的方式进入手机屏幕。</p>
      <p>以红果短剧为观察窗口，我们试图探寻这场娱乐热潮背后的故事。</p></div>
      <div class="industry-figures"><h3>红果短剧整体平台</h3><p class="chart-note">日活跃用户规模</p>
      <div class="industry-compare"><div><span>2025 年一季度</span><strong>5200 万</strong><i style="width:29.38%"></i></div>
      <div><span>2026 年 7—8 月</span><strong>1.77 亿</strong><i style="width:100%"></i></div></div>
      <p>同期月活跃用户从 1.68 亿增至 4.03 亿。日活表示一天内活跃的用户数量。</p>
      ${media('QuestMobile', '《财经》2026 年 10 月 20 日', '2025 年一季度至 2026 年 7—8 月', 'https://finance.ifeng.com/c/8xN79QUY80P')}
      </div></div>
  </section>
  <section class="news-panel wine chapter-module"><div class="news-pair"><div class="news-copy">
    <p class="news-kicker">行业现象 · 使用时长</p><h2>娱乐时间向<span class="title-highlight">头部平台</span>集中</h2>
    <p>在中国使用时长排名前 50 的 App 中，字节系应用占 41.8%。同期红果短剧的月度总使用时长同比增长 182%。</p>
    <p>月度总使用时长反映平台整体使用量，不能直接推算个人观看时长的增长。</p>
    ${media('野村证券', '新浪财经 2026 年 10 月 29 日', '2026 年 8 月，按年比较', 'https://finance.sina.cn/hkstock/gggd/2026-10-29/detail-iniwwpnz5326734.d.html?vt=4')}
    </div><div class="industry-figures"><p class="industry-number"><strong>41.8%</strong><span>字节系在上述前 50 个 App 中的使用时长份额</span></p>
    <p class="industry-number"><strong>182%</strong><span>红果短剧月度总使用时长同比增长幅度</span></p></div></div></section>
  <section class="news-panel ivory chapter-module"><div class="news-pair"><div class="news-copy">
    <p class="news-kicker">行业现象 · 漫剧应用</p><h2>从短剧到漫剧</h2>
    <p>2025 年 10 月，咸柠免费短剧升级为红果免费漫剧 App。到 2026 年 5 月，报道中的该 App 月活跃用户达到 3914 万。</p>
    <p>红果免费漫剧 App 与红果短剧整体平台分别统计。这一数字也不能代表全部 AI 漫剧用户规模。</p>
    ${media('QuestMobile（中新网文中引述）', '中新网 2026 年 9 月 3 日', '截至 2026 年 5 月', 'https://www.chinanews.com/cul/2026/09-03/10689528.shtml')}
    </div><div class="industry-figures"><p class="industry-number"><strong>3914 万</strong><span>红果免费漫剧 App 月活跃用户</span></p></div></div>
    <p class="chapter-bridge">从红果短剧整体用户规模的增长，到独立漫剧 App 的发展，短剧与漫剧正在成为移动互联网娱乐生态中值得关注的内容形态。回到日常生活，AI 漫剧究竟离我们有多近？</p>
  </section>
  <section class="news-panel ivory chapter-module" id="frequency"><div class="news-pair"><div class="news-copy">
    <p class="news-kicker">观看频率</p><h2>AI 漫剧离我们有多近？</h2>
    <p>项目组的探索性调查显示，约82%的受访者曾观看过红果平台的 AI 漫剧，约39%表示每周至少观看一次。</p>
    <div class="key-figures"><div><strong>约82%</strong><span>曾观看过</span></div><div><strong>约39%</strong><span>每周至少一次</span></div></div>
    <p>从偶然接触到频繁观看，受访者呈现出不同程度的接触与使用情况。</p>
    </div>${bars('frequency')}</div><p class="chapter-bridge">那么，人们通常在什么时候打开这些故事？</p></section>
  <section class="news-panel wine chapter-module" id="scenes"><div class="news-pair"><div class="news-copy">
    <p class="news-kicker">观看场景</p><h2>AI 漫剧如何进入我们的日常？</h2>
    <p>通勤路上、排队间隙、睡前的几分钟……“无固定场景，随机刷到就观看”以约64%的选择比例成为本次问卷中最多的情境，通勤、排队等碎片化空隙和睡前放松也各有约50%的受访者选择。</p>
    <p>相比专门安排时间追剧，AI 漫剧在这些回答中更多地表现为一种可以随时接触的娱乐内容。各场景可同时选择。</p>
    </div>${bars('scenes')}</div><p class="chapter-bridge">在这些随手点开的故事中，哪些题材更受青睐？</p></section>
  <section class="news-panel ivory chapter-module" id="genres"><div class="news-pair"><div class="news-copy">
    <p class="news-kicker">题材偏好</p><h2>我们究竟爱看什么故事？</h2>
    <p>重生、逆袭、打脸、豪门恩怨……在本次问卷中，逆袭爽文类以约64%的选择比例居首，其次是现代都市、职场与豪门恩怨（约61%），古风言情与权谋类约占54%。</p>
    <p>鲜明的人物冲突、具有辨识度的故事设定和快速展开的情节，为观察这些题材提供了切入点。题材说明仅作一般性介绍。</p>
    </div>${bars('genres')}</div></section>
  <section class="chapter-bridge-opener" id="chapter-one-end">
    <span class="bridge-index">02</span><p>这么多故事，究竟是如何被生产出来的？</p><a class="chapter-link" href="#production">继续阅读内容生产 →</a>
  </section>`
}

export function bindChapterOne() {
  document.querySelectorAll('[data-question]').forEach(chart => {
    const q = questions[chart.dataset.question]
    chart.querySelectorAll('[data-option]').forEach(button => button.addEventListener('click', () => {
      const [name, n, description, full] = q.rows[Number(button.dataset.option)]
      chart.querySelectorAll('[data-option]').forEach(b => {
        b.classList.toggle('selected', b === button)
        b.setAttribute('aria-pressed', String(b === button))
      })
      const detail = chart.querySelector('.chapter-detail')
      detail.querySelector('strong').textContent = (full || name) + ' · 约' + pct(n)
      detail.querySelector('p').textContent = description
    }))
  })
}

