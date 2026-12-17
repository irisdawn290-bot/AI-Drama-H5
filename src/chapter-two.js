const sources = {
  ip: 'https://www.jiemian.com/article/14880049.html',
  research: 'https://pdf.dfcfw.com/pdf/H3_AP202602131819912565_1.pdf',
  market: 'https://ep.ycwb.com/epaper/xkb/html/2026-04/20/content_1515_748833.htm'
}

const adaptation = [
  ['小说 IP', '从既有故事中辨识人物关系、主要冲突和适合短集呈现的情节。原创故事也可以成为起点。'],
  ['版权授权', '核对权利归属、改编范围和使用条件，取得相应授权后开展改编。具体条款以实际授权为准。'],
  ['剧本改编', '将长篇叙事拆分成分集剧本，调整信息顺序、冲突和每集的悬念。'],
  ['视觉制作', '设计角色与场景，拆解分镜，使用生成工具辅助画面制作，并由团队筛选和调整。'],
  ['漫剧成片', '整合镜头、配音、音效和字幕，完成审核与平台格式适配。']
]
const production = [
  ['剧本加工', '从小说或原创故事出发，提炼人物关系和主要情节，拆分为适合短剧呈现的分集剧本。'],
  ['人物与场景设计', '确定人物外貌、服装、场景和整体视觉风格。角色设定也为后续镜头的一致性提供参考。'],
  ['分镜设计', '将文字剧本拆解成镜头，确定人物动作、景别和画面构图。'],
  ['AI 画面生成', '使用文生图、图生视频等工具生成角色、场景与动态画面，人工筛选并修正不合适的结果。'],
  ['配音与后期', '进行配音、音效、字幕、画面筛选、镜头衔接和剪辑，必要时重新制作镜头。'],
  ['成片输出', '完成合成、内容审核和平台适配。不同团队的工具与人工分工可能不同。']
]
const roles = [
  ['网文作者', '提供原创故事、人物与世界设定，为改编提供内容基础。'],
  ['版权方', '管理作品权利，确认并授权改编和使用范围。授权条件取决于具体项目。'],
  ['制作团队', '负责剧本改编、分镜、生成结果筛选、配音剪辑和成片交付。'],
  ['AI 工具服务商', '提供图像、视频或声音生成能力，供制作团队按需使用。'],
  ['内容平台', '承担发布、推荐与分发；部分平台也参与 IP 供给和合作支持。'],
  ['观众', '观看、选择和反馈形成观看数据。流量表现与实际收益仍取决于具体合作和运营。']
]
const choices = {
  character: ['古风冷艳', '现代都市', '动漫风格'],
  setting: ['古代庭院', '现代公寓', '雨夜街道'],
  shot: ['人物特写', '中景对话', '全景展示']
}
const source = (url, label) => '<p class="chapter-source"><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a></p>'
const kicker = text => '<p class="news-kicker">' + text + '</p>'
const steps = (id, items) => '<div class="production-explorer" data-explorer="' + id + '">' +
  '<div class="explorer-options" role="group" aria-label="选择环节">' + items.map(([name], i) =>
    '<button type="button" data-step="' + i + '" aria-pressed="' + (i === 0) + '"><small>0' + (i + 1) + '</small>' + name + '</button>').join('') +
  '</div><div class="explorer-detail" aria-live="polite"><strong>' + items[0][0] + '</strong><p>' + items[0][1] + '</p></div></div>'

function selectGroup(key, title) {
  return '<fieldset class="lab-choice"><legend>' + title + '</legend>' + choices[key].map((name, i) =>
    '<label><input type="radio" name="' + key + '" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span>' + name + '</span></label>').join('') + '</fieldset>'
}

export function chapterTwo(survey) {
  const percent = count => Math.round(count / 28 * 100)
  return `
  <section class="news-divider editorial-opener opener-two chapter-two-intro" id="production">
    <p class="news-kicker">02 / 内容生产 <span>FROM TEXT TO SCREEN</span></p><span class="opener-index" aria-hidden="true">02</span>
    <div class="opener-heading"><h2>一部 AI 漫剧，<br>是怎样诞生的？</h2><p>从一本网络小说，到一部 AI 漫剧。</p><small>内容来源 → 技术生产 → 效率变化 → 利益分配 → 行业竞争</small></div>
    <figure class="opener-visual production-collage" aria-label="小说文本到漫剧画面的流程拼贴示意">
      <div class="collage-manuscript"><span>01 / IP SOURCE</span><b>人物关系</b><i></i><i></i><b>情节节点</b><i></i><i></i><i></i><small>流程示意 · 非真实小说原文</small></div>
      <img src="./assets/drama-posters/poster-08.jpg" alt="虚构 AI 漫剧人物视觉示意">
      <img src="./assets/drama-posters/poster-17.jpg" alt="虚构 AI 漫剧场景视觉示意">
      <img src="./assets/drama-posters/poster-22.jpg" alt="虚构 AI 漫剧成片封面示意">
      <figcaption>原创示意素材 · 虚构 AI 漫剧封面，不对应真实作品</figcaption>
    </figure>
    <div class="opener-marginalia"><span>EDITOR’S NOTE</span><b>故事不是按下生成键就会自动完成。</b><i>改编 · 生成 · 筛选 · 后期</i></div>
  </section>
  <section class="news-panel ivory chapter-two" id="ip-source">
    <div class="chapter-two-inner">
    ${kicker('01 · IP SOURCE')}<h2>故事从哪里来？</h2>
    <div class="chapter-two-prose"><h3>一部漫剧的起点，可能是一本小说。</h3>
    <p>上一部分中，逆袭、古风和都市等题材受到本次受访者欢迎。故事最初从哪里来？部分 AI 漫剧以网络文学、漫画等既有 IP 为基础，经过改编和视觉制作成为动态影像。原创故事也可以成为起点。</p></div>
    <div class="ip-stat"><div><strong>约 62%</strong><span>2025 年爆款微短剧中，改编自番茄小说 IP 的比例</span></div>
    <div class="ip-stat-bar" aria-hidden="true"><i></i></div><p>664 部中有 413 部改编自番茄小说 IP。统计对象为爆款微短剧，包含真人微短剧，不能据此推算 AI 漫剧中的 IP 占比。</p>
    ${source(sources.ip, '界面新闻转载《2025 年网络文学 IP 转化报告》相关报道，2026-08-05 · 2025 年爆款微短剧')}</div>
    <h3 class="interaction-heading">从小说到漫剧</h3><p class="interaction-hint">点选环节，查看改编如何推进。</p>
    ${steps('adaptation', adaptation)}
    <p class="chapter-transition">故事有了，接下来，如何让纸面上的文字真正动起来？</p></div>
  </section>
  <section class="news-panel wine chapter-two" id="ai-production"><div class="chapter-two-inner">
    ${kicker('02 · AI PRODUCTION')}<h2>文字如何变成画面？</h2>
    <div class="chapter-two-prose"><h3>从文字到画面，只需要按下生成键吗？</h3>
    <p>AI 漫剧的生产并不是简单地把小说输入 AI，就能直接得到完整作品。从剧本改编到人物设计，从分镜生成到视频合成，AI 可以参与多个环节，人工策划、筛选和后期调整仍然重要。</p></div>
    ${steps('production', production)}
    <div class="scene-lab"><div>${kicker('模拟制作体验')}<h3>为这一幕选择镜头</h3>
    <p class="lab-script">「女主重生回到三年前，发现曾经背叛自己的丈夫正在门外敲门。」</p>
    <form id="sceneLab">${selectGroup('character', '人物形象')}${selectGroup('setting', '场景')}${selectGroup('shot', '镜头')}
    <button class="chapter-action" type="submit">生成这一幕</button></form></div>
    <div class="lab-result"><div id="sceneIllustration" class="scene-illustration"></div><p id="sceneCaption" aria-live="polite">选择人物、场景和镜头后，查看对应的预制分镜示意。</p>
    <small>模拟体验 · 示意素材，无 AI 接口调用</small></div></div>
  </div></section>
  <section class="news-panel ivory chapter-two" id="efficiency"><div class="chapter-two-inner">
    ${kicker('03 · EFFICIENCY REVOLUTION')}<h2>效率提高了多少？</h2>
    <div class="chapter-two-prose"><h3>从数月到数周，生产发生了什么变化？</h3>
    <p>传统动态漫需要多个制作环节。AI 视频生成技术为人物设计、画面生成和动态制作提供了新的工具。报告中的工业化案例估算呈现了效率变化，具体项目仍有差异。</p></div>
    <div class="efficiency-tool"><h3>生产效率对比器</h3><p>以报告中的约 100 分钟全剧为比较范围。拖动时间轴，查看两种制作方式的估算周期区间。</p>
    <label class="timeline-label">时间轴标记 <output id="dayMark">14 天</output><input id="efficiencyRange" type="range" min="0" max="150" value="14" step="1"></label>
    <div class="duration-row"><span>传统动态漫</span><div class="duration-track"><i class="traditional-band"></i><b class="day-marker"></b></div><strong>约 3—5 个月</strong></div>
    <div class="duration-row"><span>工业化 AI 漫剧</span><div class="duration-track"><i class="ai-band"></i><b class="day-marker"></b></div><strong>约 7—14 天</strong></div>
    <p id="timelineStatus" aria-live="polite"></p>
    <div class="comparison-scroll"><table class="news-table"><thead><tr><th>报告比较维度</th><th>传统动态漫</th><th>工业化 AI 漫剧</th></tr></thead>
    <tbody><tr><th>单分钟成本</th><td>约 2,000—5,000 元</td><td>约 800—1,000 元以下</td></tr>
    <tr><th>团队规模</th><td>约 15—30 人</td><td>约 1—3 人</td></tr>
    <tr><th>全剧周期（约 100 分钟）</th><td>约 3—5 个月</td><td>约 7—14 天</td></tr></tbody></table></div>
    ${source(sources.research, '国信证券《Seedance 2.0 开启新机遇》，2026 年 2 月，第 20 页 · 行业参考估算')}
    <p class="chapter-source">报告对比传统动态漫（2024 年前）与工业化 AI 漫剧（2026 年一季度）；表内估算不代表所有团队。时间轴以每月约 30 天作示意换算。</p></div>
    <p class="chapter-transition">生产效率提高了，但效率的提升会让产业链中的每个人都获益吗？</p>
  </div></section>
  <section class="news-panel wine chapter-two" id="industry-chain"><div class="chapter-two-inner">
    ${kicker('04 · INDUSTRY CHAIN')}<h2>谁在这条产业链中获益？</h2>
    <div class="chapter-two-prose"><h3>一部漫剧背后，究竟有多少参与者？</h3>
    <p>从 IP 来源到内容制作，再到平台分发，不同参与者共同构成产业链。参与其中的角色各有分工，实际收益取决于项目和合作安排。</p></div>
    ${steps('roles', roles)}
    <aside class="chapter-evidence"><strong>平台也参与 IP 供给</strong><p>国信证券报告整理的政策显示，抖音在 2025 年 8 月公布漫剧扶持政策，涉及开放番茄小说 IP、版权中心对接及部分项目扶持。政策条件和收益需结合具体项目理解。</p>
    ${source(sources.research, '国信证券报告，2026 年 2 月，第 8 页 · 平台政策整理')}</aside>
    <p class="chapter-transition">一部作品从故事到成片，需要多个环节共同完成。当生产效率不断提高，参与者都能获得相应收益吗？</p>
  </div></section>
  <section class="news-panel ivory chapter-two" id="competition"><div class="chapter-two-inner">
    ${kicker('05 · INDUSTRY COMPETITION')}<h2>低成本，就意味着高收益吗？</h2>
    <div class="chapter-two-prose"><h3>故事越来越多，爆款却没有那么容易。</h3>
    <p>AI 工具为更多团队提供了进入制作环节的机会。作品供给增加，获得大量关注仍面临竞争。</p></div>
    <div class="market-stat"><div class="market-metrics">
      <div><strong>约 6 万部</strong><span>2025 年上线漫剧</span></div>
      <div><strong>96 部</strong><span>播放量破亿</span></div>
      <div class="market-ratio"><strong>0.16%</strong><span>约占上线总量</span></div>
    </div><p>据新快报转引 DataEye-ADX 行业版，2025 年上线约 6 万部漫剧，其中 96 部播放量破亿，约占 0.16%。</p>
    <div class="market-scale" id="marketTiles" data-selected="hit" role="img" aria-label="实际比例示意：达到破亿标准约占 0.16%">
      <div class="market-track"><i></i></div><div class="market-scale-labels"><span>0%</span><span>全部上线作品</span><span>100%</span></div>
    </div>
    <div class="market-zoom" aria-label="局部放大示意，0 至 1%，其中约 0.16%">
      <span>局部放大示意 · 0—1%</span><div class="market-zoom-track"><i></i></div><b>0.16%</b>
    </div>
    <div class="tile-controls" role="group" aria-label="查看播放量分类"><button type="button" data-category="hit" aria-pressed="true">达到破亿标准</button><button type="button" data-category="other" aria-pressed="false">其余作品</button></div>
    <p id="tileStatus" aria-live="polite">达到播放量破亿标准</p>
    <p>这里的 0.16% 仅指播放量破亿的比例，不能据此判断盈利率或行业成功率。</p>
    ${source(sources.market, '新快报，2026-04-20 · 转引 DataEye-ADX 行业版，2025 年上线漫剧')}</div>
    <div class="survey-support"><h3>受访者如何看待生产优势？</h3>
    <p>约 ${percent(survey.rows[0][1])}% 选择了生产周期短、产能高、供给量大，约 ${percent(survey.rows[1][1])}% 选择了制作成本更低、降低 IP 改编门槛。这里记录的是受访者的认知。</p>
    <p class="survey-source">数据来源：项目组问卷调查 · 多选题，比例之和可超过 100%</p></div>
    <p class="chapter-transition">当故事可以被快速制造，什么才是真正稀缺的？</p>
    <a class="chapter-next" href="#after">从 AI 漫剧里获得了什么？又失去了什么？ <span aria-hidden="true">→</span></a>
  </div></section>`
}

function illustration(character, setting, shot) {
  const palettes = [
    ['#673c42','#d7a67d','#392735','#b85e50'], ['#384858','#b8a49a','#263343','#88736d'], ['#644c72','#e1ae91','#352942','#b26182']
  ]
  const [wall, light, dark, accent] = palettes[character]
  const backgrounds = [
    '<path d="M0 128 L100 64 201 128Z" fill="#402b37"/><path d="M20 130H220V240H20Z" fill="#9b5a51"/><path d="M45 143H195V240H45Z" fill="#613943"/><path d="M0 215Q75 181 130 210T320 200V240H0Z" fill="#503746"/>',
    '<path d="M15 20H135V151H15Z" fill="#293746" stroke="#b5a398" stroke-width="5"/><path d="M20 75H130M75 22V148" stroke="#b5a398" stroke-width="3"/><path d="M0 203H320V240H0Z" fill="#51404a"/><path d="M222 25H301V202H222Z" fill="#66504f" stroke="#aa8270" stroke-width="4"/>',
    '<path d="M0 68H55V190H0ZM59 34H111V190H59ZM228 44H320V190H228Z" fill="#293344"/><path d="M0 192L150 162 320 192V240H0Z" fill="#3a4052"/><path d="M18 20L4 58M60 5L39 57M120 6L104 48M220 2L199 53M284 11L261 65" stroke="#b8c6d6" stroke-width="2" opacity=".65"/>'
  ]
  const scale = [1.48, 1, .68][shot]
  const y = [2, 32, 72][shot]
  const hair = character === 0 ? '<path d="M-18 21Q-25-5 0-10Q25-5 18 26L12 9Q0 3-14 18Z" fill="' + dark + '"/><path d="M-8-8L0-22 8-8" fill="' + dark + '"/>' :
    '<path d="M-18 22Q-25-7 1-10Q26-5 18 25L11 13Q0 6-14 18Z" fill="' + dark + '"/>'
  return '<svg viewBox="0 0 320 240" role="img" aria-label="模拟分镜示意"><defs><linearGradient id="sceneLight" x2="1" y2="1"><stop stop-color="' + light + '"/><stop offset="1" stop-color="' + wall + '"/></linearGradient></defs>' +
    '<rect width="320" height="240" fill="url(#sceneLight)"/>' + backgrounds[setting] +
    '<g transform="translate(150 ' + y + ') scale(' + scale + ')">' + hair +
    '<path d="M-12 43Q-36 48-40 105L-45 155H45L37 100Q33 49 12 43Z" fill="' + accent + '"/>' +
    '<path d="M-12 43L0 61 12 43" fill="' + light + '"/><ellipse cy="22" rx="15" ry="21" fill="' + light + '"/>' + hair +
    '<path d="M-8 24h4m8 0h4" stroke="' + dark + '" stroke-width="2" stroke-linecap="round"/><path d="M-4 34q4 2 8 0" stroke="' + wall + '" fill="none"/></g>' +
    '<path d="M8 24V8H24M296 8H312V24M8 216V232H24M296 232H312V216" fill="none" stroke="#f5dfc4" stroke-width="2" opacity=".8"/></svg>'
}

export function bindChapterTwo() {
  const explorers = { adaptation, production, roles }
  document.querySelectorAll('[data-explorer]').forEach(root => {
    const items = explorers[root.dataset.explorer]
    root.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
      const index = Number(button.dataset.step)
      root.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-pressed', String(b === button)))
      const detail = root.querySelector('.explorer-detail')
      detail.innerHTML = '<strong>' + items[index][0] + '</strong><p>' + items[index][1] + '</p>'
    }))
  })
  const form = document.querySelector('#sceneLab')
  const showScene = (a, b, c, generated) => {
    document.querySelector('#sceneIllustration').innerHTML = illustration(a, b, c)
    document.querySelector('#sceneCaption').textContent = (generated ? '当前示意 · ' : '预览示意 · ') + [choices.character[a], choices.setting[b], choices.shot[c]].join(' / ')
  }
  if (form) {
    showScene(0, 0, 0, false)
    form.addEventListener('submit', event => {
      event.preventDefault()
      const data = new FormData(form)
      showScene(Number(data.get('character')), Number(data.get('setting')), Number(data.get('shot')), true)
    })
  }
  const range = document.querySelector('#efficiencyRange')
  function updateTimeline() {
    const day = Number(range.value)
    document.querySelector('#dayMark').textContent = day + ' 天'
    document.querySelectorAll('.day-marker').forEach(marker => marker.style.left = (day / 150 * 100) + '%')
    const status = day >= 90 ? '传统动态漫的估算周期区间 · 单分钟约 2,000—5,000 元 · 团队约 15—30 人。' :
      day >= 7 && day <= 14 ? '工业化 AI 漫剧的估算周期区间 · 单分钟约 800—1,000 元以下 · 团队约 1—3 人。' :
      '此标记位于两个估算周期区间之外。表中成本和人数为全剧制作参考值。'
    document.querySelector('#timelineStatus').textContent = status
  }
  range?.addEventListener('input', updateTimeline)
  if (range) updateTimeline()
  const grid = document.querySelector('#marketTiles')
  const controls = [...document.querySelectorAll('[data-category]')]
  function category(value) {
    if (grid) grid.dataset.selected = value
    controls.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.category === value)))
    document.querySelector('#tileStatus').textContent = value === 'hit' ? '达到播放量破亿标准' : '未达到本次统计设定的破亿标准'
  }
  controls.forEach(b => b.addEventListener('click', () => category(b.dataset.category)))
}

