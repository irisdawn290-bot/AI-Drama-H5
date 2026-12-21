const links = {
  time: 'https://finance.ifeng.com/c/8xN79QUY80P',
  story: 'https://www.thepaper.cn/newsDetail_forward_34599499',
  peach: 'https://www.thepaper.cn/newsDetail_forward_32923222',
  platform: 'https://www.thepaper.cn/newsDetail_forward_32893995',
  court: 'https://www.jiemian.com/article/15183853.html',
  civil: 'https://www.court.gov.cn/zixun/xiangqing/233181.html',
  opinion: 'https://www.court.gov.cn/zixun/xiangqing/511101.html',
  types: 'https://www.thepaper.cn/newsDetail_forward_33757925'
}
const ref = (url, label) => '<p class="three-source"><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a></p>'
const tag = text => '<p class="news-kicker">' + text + '</p>'
const choices = [
  ['A', '原谅曾经伤害自己的人', '她决定先接受道歉。转身时，她发现对方递来的礼物里藏着一封旧信。'],
  ['B', '开始复仇，让所有人付出代价', '她当众揭开对方的谎言。对方却拿出另一份证据，局面再次逆转。'],
  ['C', '隐藏重生的秘密，等待时机', '她假装一无所知，悄悄记下对方的行动。下一刻，门外传来熟悉的敲门声。']
]
const jobs = [
  ['编剧', '辅助构思、生成和修改文本', '决定人物塑造、故事方向与叙事判断', '更多时间可用于筛选方案，故事方向仍需创作决策。'],
  ['插画师', '辅助生成人物和场景', '把控美术风格、细节与整体视觉表达', '可以快速探索视觉方案，细节和审美仍需人工把关。'],
  ['动画师', '参与动态画面生成', '把控动作衔接、镜头设计与画面质量', '生成结果可能需要反复筛选和修正。'],
  ['配音演员', '生成语音供制作使用', '选择和调整角色情绪、声音表现与最终效果', '合成语音增加了声音方案，也需要关注授权和表达。'],
  ['剪辑师', '辅助素材处理', '判断叙事节奏、镜头组织与情绪表达', '素材处理可以加快，镜头取舍仍影响叙事。']
]
const events = [
  ['3 月 27 日', '作品上线', '据界面新闻报道，红果短剧平台上线 AI 短剧《桃花簪》。', links.court, '界面新闻 · 2026-10-14'],
  ['3 月 30—31 日', '当事人提出质疑', '网友“白菜”与模特“七海”先后称剧中角色与自己此前发布的形象相似。七海质疑“何掌柜”使用了她的面部特征。', links.peach, '澎湃新闻 · 2026-04-08'],
  ['4 月 3 日', '平台处理', '红果短剧官方账号称，出品方在审核期未能提供足够的素材合规使用证据。平台全面下架该剧，并暂停该出品方上传剧集 15 天。这是平台治理决定。', links.platform, '红果短剧声明，经澎湃新闻刊载 · 2026-04-03'],
  ['4 月', '提起诉讼', '据界面新闻报道，七海以人格权纠纷起诉出品方杭州映趣拾光科技有限公司、平台北京笔墨留香科技有限公司及运营方成都微麻微辣文化传播有限公司。', links.court, '界面新闻 · 2026-10-14'],
  ['10 月 10 日', '法院开庭', '杭州市西湖区人民法院开庭，未当庭宣判。原告请求道歉、消除影响及赔偿等。被告对可识别性或平台责任提出异议。另案当事人“白菜”在其案件开庭前与相关方和解。', links.court, '界面新闻 · 2026-10-14']
]
const rights = [
  ['肖像权是什么？', '民法典第 1018 条保护自然人依法制作、使用、公开或许可他人使用自己的肖像。肖像强调能够识别特定自然人。'],
  ['哪些行为可能涉及侵权？', '第 1019 条禁止以丑化、污损或利用信息技术伪造等方式侵害肖像权。未经同意制作、使用、公开他人肖像，法律另有规定的除外。是否侵权须结合具体事实判断。'],
  ['发生争议如何维权？', '可先保存相关证据，通过平台投诉渠道反映情况，必要时咨询专业法律人士。具体路径取决于事实、证据和适用规则。']
]
const actions = [
  ['保存证据', '保存作品页面、视频、发布时间和发布账号等信息，尽量保留原始记录。'],
  ['收集材料', '整理能够证明本人身份、肖像特征及相关时间的信息。'],
  ['联系平台', '通过平台投诉渠道说明争议，提交材料并保存反馈。'],
  ['寻求法律帮助', '根据具体情况咨询专业法律人士，通过合法途径维护权益。']
]
function explorer(id, items, details) {
  return '<div class="three-explorer" data-three-explorer="' + id + '"><div class="three-options" role="group" aria-label="选择查看">' +
    items.map((item, i) => '<button type="button" data-three-index="' + i + '" aria-pressed="' + (i === 0) + '"><small>' + (id === 'events' ? item[0] : '0' + (i + 1)) + '</small>' + (id === 'events' ? item[1] : item[0]) + '</button>').join('') +
    '</div><div class="three-detail" aria-live="polite">' + details(items[0], 0) + '</div></div>'
}
const basic = item => '<strong>' + item[0] + '</strong><p>' + item[1] + '</p>'
const jobDetail = item => '<strong>' + item[0] + '</strong><dl><dt>AI 可参与</dt><dd>' + item[1] + '</dd><dt>人工判断</dt><dd>' + item[2] + '</dd><dt>可能的变化</dt><dd>' + item[3] + '</dd></dl>'
const eventDetail = item => '<strong>' + item[0] + ' · ' + item[1] + '</strong><p>' + item[2] + '</p>' + ref(item[3], item[4])
const modes = [
  ['人工主导创作', '创作者提出故事、设计人物与镜头，组织绘制、录音和剪辑。各环节的表达取舍由创作者协同完成。'],
  ['AI 辅助创作', '创作者设定故事和视觉方向，借助工具生成候选素材，再筛选、修改、组织镜头与声音。使用素材时仍需核对授权。']
]

export function chapterThree(chart, timeTool) {
  return `
  <section class="news-divider editorial-opener opener-three three-intro" id="after">
    ${tag('03 / 观看之后 · ATTENTION / AUTHORSHIP / RIGHTS')}<span class="opener-index" aria-hidden="true">03</span>
    <div class="opener-heading"><h2>当故事可以无限生成，<br><em>我们会失去什么？</em></h2><p>从观看体验到创作边界，AI 漫剧带来的不只是效率革命。</p><a class="chapter-link" href="#audience">继续阅读观看之后 →</a></div>
    <aside class="aftermath-composition" aria-label="观看之后的三个观察方向"><span>FIELD / 03</span><div><b>01</b><strong>注意力</strong><small>WATCHING</small></div><div><b>02</b><strong>创作空间</strong><small>AUTHORSHIP</small></div><div><b>03</b><strong>肖像边界</strong><small>RIGHTS</small></div><i aria-hidden="true"></i></aside>
  </section>
  <section class="three-section ivory" id="audience"><div class="three-inner">
    ${tag('01 · THE AUDIENCE')}<h2>观众：我们为什么停不下来？</h2>
    <div class="three-block"><h3>你能猜到下一集吗？</h3>
    <p class="three-lede">「被丈夫背叛的女主重生回到三年前。曾经欺辱她的人，如今又出现在她面前。」</p>
    ${tag('模拟剧情 · 预设分支')}
    <div class="three-choices" role="group" aria-label="选择剧情走向">${choices.map((c,i) => '<button type="button" data-plot="' + i + '" aria-pressed="false">' + c[0] + ' · ' + c[1] + '</button>').join('')}</div>
    <div class="three-detail" id="plotResult" aria-live="polite" hidden></div>
    <p id="plotQuestion" hidden>你是不是已经猜到了接下来的剧情，却还是想看看她如何复仇？</p>
    <p class="three-note">这是预设的虚构剧情互动，选择不会计入调查。</p></div>
    <div class="three-block"><h3>我们究竟在追什么？</h3>
    <p>有些故事依靠明确的善恶对立、密集冲突和持续的情绪反馈推进。观众可能预料到走向，仍想看到下一次反转。</p>
    <aside class="three-evidence"><strong>从报道中的作品看反转</strong>
    <p>《丑狐》改编自《聊斋志异》同名篇目。报道介绍，狐妖不断馈赠书生，却在书生富贵后遭到厌弃，最终收回馈赠。关系的逆转构成了故事的情绪节点。</p>
    <p>同一报道也提到《重生螳螂，觉醒无限吞噬进化》。重生是其中可见的类型设定，个别作品的选择无法代表全部漫剧。</p>
    ${ref(links.story, '澎湃号·媒体，2026-12-01')}</aside>
    <p class="three-quote">我们追逐的，究竟是故事本身，还是故事带来的情绪满足？</p>
    <details class="three-more"><summary>补充观察 · 受访者记住了什么</summary>${chart('memory')}</details></div>
    <div class="three-block"><h3>时间去哪了？</h3>
    <p>《财经》引述 QuestMobile 数据，2026 年第三季度，红果免费短剧的月人均单日使用时长约 151 分钟，约 2.5 小时。统计覆盖红果免费短剧整体使用，无法单独归因于 AI 漫剧，也不表示每人连续观看这么久。</p>
    ${ref(links.time, '《财经》，2026-10-20 · QuestMobile，2026 年第三季度')}
    <div class="time-ring-tool"><div class="time-ring" id="lifeRing" role="img" aria-label="24 小时时间分配示意圆环">
      <svg class="time-ring-svg" viewBox="0 0 240 240" aria-hidden="true"><g transform="rotate(-90 120 120)">
        <circle class="ring-segment" data-ring="redfruit" cx="120" cy="120" r="95" pathLength="1440" />
        ${['阅读','学习','运动','社交','休息'].map(v => '<circle class="ring-segment" data-ring="' + v + '" cx="120" cy="120" r="95" pathLength="1440" />').join('')}
        <circle class="ring-segment" data-ring="other" cx="120" cy="120" r="95" pathLength="1440" />
      </g></svg><div class="ring-center"><strong>24</strong><span>小时</span></div></div>
    <div><h4>如果重新分配这段时间</h4><p class="three-note">酒红代表红果使用参照，其他颜色代表各项活动，浅色代表其他时间。选择活动并调整分钟数，合计不超过 151 分钟。</p>
    <div class="three-choices" role="group" aria-label="选择生活活动">${['阅读','学习','运动','社交','休息'].map((v,i) => '<button type="button" data-life="' + v + '" aria-pressed="' + (i === 0) + '">' + v + '</button>').join('')}</div>
    <ul class="life-legend" aria-label="时间圆环图例">
      <li data-life-legend="redfruit">红果使用参照</li>
      ${['阅读','学习','运动','社交','休息'].map(v => '<li data-life-legend="' + v + '">' + v + '</li>').join('')}
      <li data-life-legend="other">其他时间</li>
    </ul>
    <label class="life-range">分配给<span id="lifeName">阅读</span> <output id="lifeMinutes">30</output> 分钟
    <input type="range" id="lifeRange" min="0" max="151" value="30" step="1"></label>
    <p id="lifeStatus" aria-live="polite">红果使用参照剩余 121 分钟，阅读 30 分钟，其他时间 1289 分钟。</p>
    <p class="three-note">这是个人假设的重新分配，其他时间未细分。没有测量实际活动，也不说明 AI 漫剧造成注意力损害。</p></div></div>
    <p class="three-quote">短剧没有直接夺走我们的时间，但它正在参与我们对时间的分配。</p></div>
    ${timeTool}
  </div></section>
  <section class="three-section wine" id="creators"><div class="three-inner">
    ${tag('02 · THE CREATORS')}<h2>创作者：当创作变得越来越容易</h2>
    <div class="three-block"><h3>当一部作品可以被快速生成，创作者的价值在哪里？</h3>
    <p>AI 工具参与剧本构思、人物设计、画面生成、配音和后期等环节，为个人创作者提供新的机会，也改变了协作方式。具体分工随作品与团队而异。</p>
    <p>《澎湃号·媒体》报道提到，《丑狐》创作者夜梦人重读原著后，重新调整了角色面部轮廓。生成画面之后，审美取舍仍影响作品呈现。</p>
    ${ref(links.story, '澎湃号·媒体，2026-12-01')}
    <h4>五种岗位如何参与</h4>${explorer('jobs', jobs, jobDetail)}</div>
    <div class="three-block"><h3>效率提高之后呢？</h3>
    <p>工具降低了尝试创作的门槛。相似内容也可能更快进入市场，创作者面临新的竞争。生产效率是否压缩某些工作空间，需要结合具体岗位和项目观察。</p>
    <p class="three-quote">AI 降低了创作门槛，却没有自动解决创作价值的问题。</p>
    <details class="three-more"><summary>补充观察 · 受访者对同质化的感受</summary>${chart('homogeneity')}</details></div>
    <div class="three-block"><h3>什么才是创作的价值？</h3>
    <p>点选两种创作方式，查看人工参与的环节。以下为一般流程的观点讨论。</p>
    ${explorer('modes', modes, basic)}
    <p class="three-quote">创作工具的不同，并不必然决定作品的价值。</p>
    <p>值得讨论的是，创作者投入的构思、表达、判断和劳动，如何得到尊重。</p>
    <details class="three-more"><summary>补充观察 · 受访者提到的观看障碍</summary>${chart('defects')}</details>
    <details class="three-more"><summary>补充观察 · 行业态度与改进方向</summary>${chart('outlook')}${chart('improvements')}</details>
    <p class="three-transition">当 AI 不仅能够生成故事，还能生成一个人的面孔，技术的边界又在哪里？</p></div>
  </div></section>
  <section class="three-section ivory" id="rights"><div class="three-inner">
    ${tag('03 · THE RIGHTS')}<h2>权利：如果我的脸出现在剧里</h2>
    <div class="three-block"><h3>如果有一天，AI 把你的脸变成了剧中角色？</h3>
    <p>《桃花簪》引发的争议中，七海认为角色与自己的形象高度相似。沿时间线查看报道中的事件、平台决定和庭审进展。</p>
    ${explorer('events', events, eventDetail)}
    <p class="three-note">司法进展以 2026 年 10 月 14 日报道为依据。公开资料检索截至 2026 年 12 月 15 日，未查到可确认的后续裁判结果。</p></div>
    <div class="three-block"><h3>作品下架之后，责任如何认定？</h3>
    <p>七海主张肖像权和名誉权受到侵害，请求道歉、消除影响及赔偿。出品方和运营方认为，仅凭相似不足以认定可识别性；平台称自己是网络服务提供者，对相关画面的可识别性及应知责任提出异议。</p>
    <p>这些是庭审中各方的主张。是否构成侵权、由谁承担责任，需由法院结合证据认定。平台下架不等于司法判决。</p>
    ${ref(links.court, '界面新闻 · 2026-10-14，庭审报道')}</div>
    <div class="three-block"><h3>当 AI 开始生成一张熟悉的脸</h3>
    <figure class="three-photo"><img src="./news/chouhu-thepaper-20261201.jpg" alt="澎湃号报道使用的《丑狐》剧照" loading="lazy"><figcaption>《丑狐》截图，来源于澎湃号·媒体报道，2026-12-01。画面仅用于说明报道对象。</figcaption></figure>
    <p>2026 年 11 月 24 日，七海Christine 在社交平台质疑《丑狐》剧中形象疑似使用了她的面部素材。报道介绍，该剧由夜梦人创作，改编自《聊斋志异》。</p>
    <p>报道没有提供认定侵权的裁判结果。11 月 26 日的报道表示，创作者及制作方当时尚未就融脸质疑公开回应。</p>
    ${ref(links.story, '澎湃号·媒体 · 2026-12-01')}${ref('https://www.cztv.com/newsDetail/919506', '新蓝网 · 2026-11-26')}
    <div class="case-compare"><p><strong>《桃花簪》</strong><br>当事人质疑 → 平台下架 → 人格权纠纷开庭。</p>
    <p><strong>《丑狐》</strong><br>作品受到关注后，当事人提出融脸质疑。两案的事实、主体和司法进展需分别核实。</p></div>
    <p class="three-quote">当 AI 让人物形象生成变得更加容易，素材授权与个人权益保护也面临新的考验。</p></div>
    <div class="three-block"><h3>技术可以生成一张脸，但能否随意使用一个人的肖像？</h3>
    <p>《民法典》第 1018、1019 条规定了肖像权及其保护。最高法 2026 年发布的涉人工智能纠纷意见进一步关注可识别特定自然人的虚拟数字形象及其使用。</p>
    ${ref(links.civil, '最高人民法院 · 《民法典》第 1018、1019 条')}
    ${ref(links.opinion, '最高人民法院 · 2026-09-07 发布的意见及说明')}
    ${explorer('rights', rights, basic)}</div>
    <div class="three-block"><h3>如果是你，你会怎么办？</h3>
    <p>你发现自己的脸未经授权出现在一部 AI 漫剧中。点选步骤查看一般性的处理信息。</p>
    ${explorer('actions', actions, basic)}
    <p class="three-note">本段为一般性维权信息，不构成针对具体案件的法律意见。</p>
    <p class="three-quote">技术可以改变影像的生成方式，但不能因此绕过对一个真实个体的尊重。</p></div>
  </div></section>`
}

export function chapterThreeEnd() {
  return `<section class="three-finale" id="ending"><div class="finale-art" aria-hidden="true"><i></i></div>
    <div class="finale-copy"><div data-finale-reveal><p>我们获得了更多故事。</p><p>获得了更便捷的观看方式。</p><p>也获得了更低门槛的创作工具。</p></div>
    <div data-finale-reveal><p>但与此同时，我们开始重新思考</p>
    <p>当故事可以被快速复制，原创还有多重要？</p><p>当内容不断争夺我们的注意力，我们是否还能自由地分配时间？</p>
    <p>当 AI 可以生成任何一张脸，个人的肖像又该如何得到保护？</p></div>
    <div data-finale-reveal><h2>技术可以让故事无限生成。<br><em>但故事的价值，不应该只由生成速度决定。</em></h2>
    <p class="finale-end">THE END</p><p>感谢观看。</p></div></div></section>`
}

export function bindChapterThree() {
  const groups = {
    jobs: [jobs, jobDetail], modes: [modes, basic], events: [events, eventDetail],
    rights: [rights, basic], actions: [actions, basic]
  }
  document.querySelectorAll('[data-three-explorer]').forEach(root => {
    const [items, render] = groups[root.dataset.threeExplorer]
    root.querySelectorAll('[data-three-index]').forEach(button => button.addEventListener('click', () => {
      root.querySelectorAll('[data-three-index]').forEach(b => b.setAttribute('aria-pressed', String(b === button)))
      root.querySelector('.three-detail').innerHTML = render(items[Number(button.dataset.threeIndex)])
    }))
  })
  document.querySelectorAll('[data-plot]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-plot]').forEach(b => b.setAttribute('aria-pressed', String(b === button)))
    const result = document.querySelector('#plotResult')
    result.textContent = choices[Number(button.dataset.plot)][2]
    result.hidden = false
    document.querySelector('#plotQuestion').hidden = false
  }))
  const range = document.querySelector('#lifeRange')
  let activity = '阅读'
  const activities = ['阅读', '学习', '运动', '社交', '休息']
  const allocations = Object.fromEntries(activities.map(name => [name, name === '阅读' ? 30 : 0]))
  function updateLife() {
    if (!range) return
    const total = activities.reduce((sum, name) => sum + allocations[name], 0)
    const remaining = 151 - total
    document.querySelector('#lifeName').textContent = activity
    document.querySelector('#lifeMinutes').textContent = allocations[activity]
    range.max = String(151 - (total - allocations[activity]))
    range.value = String(allocations[activity])
    const ring = document.querySelector('#lifeRing')
    const colors = ['#a52b42', ...activities.map(name => {
      const button = document.querySelector('[data-life="' + name + '"]')
      return getComputedStyle(button).getPropertyValue('--life-color').trim()
    }), '#d9cbb8']
    const durations = [remaining, ...activities.map(name => allocations[name]), 1289]
    let position = 0
    const segments = [...ring.querySelectorAll('.ring-segment')]
    segments.forEach((segment, i) => {
      const duration = durations[i]
      segment.style.strokeDasharray = duration + ' ' + (1440 - duration)
      segment.style.strokeDashoffset = String(-position)
      segment.style.stroke = colors[i]
      position += duration
    })
    const allocated = activities.filter(name => allocations[name] > 0).map(name => name + ' ' + allocations[name] + ' 分钟')
    const status = ['红果使用参照剩余 ' + remaining + ' 分钟', ...allocated, '其他时间 1289 分钟'].join('，') + '。'
    ring.setAttribute('aria-label', '24 小时时间分配。' + status)
    document.querySelector('#lifeStatus').textContent = status
    document.querySelectorAll('[data-life-legend]').forEach(el => el.classList.toggle('is-selected', el.dataset.lifeLegend === activity))
  }
  document.querySelectorAll('[data-life]').forEach(button => button.addEventListener('click', () => {
    activity = button.dataset.life
    document.querySelectorAll('[data-life]').forEach(b => b.setAttribute('aria-pressed', String(b === button)))
    updateLife()
  }))
  range?.addEventListener('input', () => {
    allocations[activity] = Number(range.value)
    updateLife()
  })
  updateLife()
  const ring = document.querySelector('#lifeRing')
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (ring && 'IntersectionObserver' in window && !reduceMotion) {
    try {
      const ringObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { ring.classList.add('is-visible'); ringObserver.disconnect() }
      }), { threshold: .06, rootMargin: '0px 0px -4% 0px' })
      ringObserver.observe(ring)
    } catch (_) { ring.classList.add('is-visible') }
  } else ring?.classList.add('is-visible')
  const revealTargets = [...document.querySelectorAll('[data-finale-reveal], .three-block')]
  if ('IntersectionObserver' in window && !reduceMotion) {
    try {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-seen'); observer.unobserve(entry.target) }
      }), { threshold: .06, rootMargin: '0px 0px -4% 0px' })
      revealTargets.forEach(el => { el.classList.add('will-reveal'); observer.observe(el) })
    } catch (_) { revealTargets.forEach(el => el.classList.add('is-seen')) }
  } else revealTargets.forEach(el => el.classList.add('is-seen'))
}

