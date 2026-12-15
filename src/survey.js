// 问卷星统计截图，28 份有效样本。数值使用人数，百分比按 28 人计算。
const N = 28
const palette = ['#a82343', '#d75b56', '#d59b57', '#82738b', '#667d82', '#9c806e', '#b9a894', '#7c555c']

export const SURVEY = {
  frequency: { single: true, rows: [
    ['每周观看 4 次及以上', 4], ['每周观看 1—3 次', 7], ['每月观看 1—3 次', 7],
    ['仅零星看过 1—2 次', 5], ['从未观看过红果 AI 漫剧', 5]
  ] },
  scenes: { rows: [
    ['无固定场景，随机刷到就看', 18], ['通勤、排队等碎片化空隙', 14],
    ['睡前放松', 14], ['学习、工作间隙摸鱼解压', 9],
    ['专门留出时间连续追更', 4], ['和朋友家人一起观看、讨论剧情', 2]
  ] },
  genres: { rows: [
    ['逆袭爽文类（赘婿、重生、打脸）', 18], ['现代都市、职场、豪门恩怨', 17],
    ['古风言情、古言权谋', 15], ['悬疑、复仇、探案', 12],
    ['玄幻、修仙、奇幻', 9], ['家庭伦理、婆媳亲子', 3], ['其他', 1]
  ] },
  production: { rows: [
    ['生产周期短、产能高、供给量大', 23], ['制作成本更低、降低 IP 改编门槛', 21],
    ['分镜、画面表达自由度更高', 18], ['适配竖屏短视频观看习惯', 15],
    ['没有明显生产优势', 3]
  ] },
  memory: { single: true, rows: [
    ['记得核心反转和爽点，细节容易模糊', 11], ['只留下情绪感受，很快忘记大部分细节', 10],
    ['很难回忆人物，只记得当时的情绪', 5], ['能完整复述主线、人物关系和关键伏笔', 2]
  ] },
  homogeneity: { single: true, rows: [
    ['模板化、套路化是行业普遍问题', 15], ['部分作品套路严重，仍有少量差异化作品', 10],
    ['同质化主要是爽文题材本身的问题', 2], ['没有明显感受到同质化', 1]
  ] },
  defects: { rows: [
    ['人物表情僵硬、动作违和、AI 感强', 19], ['画面透视或人物绘制存在 Bug', 14],
    ['AI 配音语调平直、缺少情绪起伏', 12], ['剧情为爽感强行闭环', 10],
    ['广告或弹窗打断节奏', 8], ['分镜粗糙、叙事衔接生硬', 7], ['几乎没有受到影响', 2]
  ] },
  outlook: { single: true, rows: [
    ['看好 AI 漫剧发展', 12], ['持中立态度', 12], ['不太看好', 1], ['没有持续关注意愿', 3]
  ] },
  improvements: { rows: [
    ['完善版权审核、规范网文 IP 改编授权', 19], ['提升 AI 画面、配音、动作质感', 19],
    ['鼓励原创剧本、减少模板化', 14], ['约束低俗、狗血和价值观偏颇内容', 14],
    ['建立内容分级', 8], ['由市场自然筛选，无需过多干预', 2]
  ] }
}

const percent = count => String(Number((count / N * 100).toFixed(2))) + '%'
const source = '数据来源：问卷星调查，有效样本 28 份，受访者主要来自上海。数据仅反映本次受访者的观看体验与态度，不代表全国用户。'

function chart(key) {
  const { rows, single } = SURVEY[key]
  let start = 0
  const slices = rows.map(([, count], i) => {
    const end = start + count / N * 100
    const slice = palette[i % palette.length] + ' ' + start + '% ' + end + '%'
    start = end
    return slice
  })
  const gradient = single ? 'conic-gradient(' + slices.join(',') + ')' :
    'conic-gradient(' + palette[0] + ' 0% ' + (rows[0][1] / N * 100) + '%, #dfd3c3 ' + (rows[0][1] / N * 100) + '% 100%)'
  const legend = rows.map(([label, count], i) => {
    const color = palette[i % palette.length]
    const content = '<span class="chart-dot" style="--dot:' + color + '"></span><span>' + label + '</span><b>' + percent(count) + '</b>'
    return '<li>' + (single ? '<div class="chart-row">' + content + '</div>' :
      '<button class="chart-row' + (i === 0 ? ' selected' : '') + '" type="button" aria-pressed="' + (i === 0) + '" data-count="' + count + '" data-color="' + color + '">' + content + '</button>') + '</li>'
  }).join('')
  return '<figure class="survey-chart" data-chart="' + key + '">' +
    '<div class="pie-wrap"><div class="survey-pie" aria-hidden="true" style="--pie:' + gradient + '">' +
    '<div class="pie-center"><strong>' + (single ? N : percent(rows[0][1])) + '</strong><small>' + (single ? '份样本' : '选择比例') + '</small></div></div></div>' +
    '<figcaption><p class="chart-note">' + (single ? '单选 · 各项占比' : '多选 · 点选项目查看占比；每项以 28 人为分母，合计可超过 100%') + '</p>' +
    '<ul class="chart-legend">' + legend + '</ul></figcaption></figure>'
}

function panel(key, kicker, title, copy, tone = 'ivory') {
  return '<section class="news-panel ' + tone + '" id="survey-' + key + '">' +
    '<div class="news-pair"><div class="news-copy"><p class="news-kicker">' + kicker + '</p><h2>' + title + '</h2><p>' + copy + '</p></div>' +
    chart(key) + '</div><p class="survey-source">' + source + '</p></section>'
}

export function newsMarkup() {
  return `
  <section class="news-divider ivory" id="viewing"><p class="news-kicker">01 观看现象</p>
    <h2>红果 AI 漫剧如何<br><em>进入日常观看</em></h2>
    <p>从观看频率、使用场景到题材偏好，看看这 28 份问卷记录了怎样的观看体验。</p>
  </section>
  ${panel('frequency', '观看频率 · 单选', '谁在看 AI 漫剧？', '在本次受访者中，每周观看 1—3 次和每月观看 1—3 次的比例均为 25%。也有 17.86% 的受访者从未观看过红果 AI 漫剧。')}
  ${panel('scenes', '观看场景 · 多选', '刷到就看，还是在碎片时间看？', '64.29% 选择无固定场景、刷到就看；通勤排队和睡前放松各有 50% 的受访者选择。不同场景可以同时出现。', 'wine')}
  ${panel('genres', '题材偏好 · 多选', '观众更容易被什么类型吸引？', '在这次调查中，逆袭爽文类和现代都市、职场、豪门恩怨题材的选择比例分别为 64.29% 和 60.71%。')}
  <section class="news-divider wine" id="production"><p class="news-kicker">02 内容生产</p>
    <h2>从网文 IP 到<em>平台分发</em></h2><p>部分 AI 漫剧从网络文学或故事 IP 改编开始，经过剧本加工、画面与声音生成、人工筛选和后期制作，再进入平台分发。人工参与程度随作品和团队而异。</p>
    <div class="flow-track" aria-label="生产流程"><span>小说 IP</span><span>剧本加工</span><span>AI 生成</span><span>后期制作</span><span>平台分发</span></div>
    <details class="flow-details"><summary>展开流程说明</summary><p>故事 IP 经授权后进入剧本改编，长篇叙事被拆分为短集与镜头。生成环节制作画面或声音，团队筛选、剪辑并修正成片，随后由平台上线和分发。具体分工因作品而异。</p></details>
  </section>
  <section class="news-panel ivory"><div class="news-pair"><div class="news-copy"><p class="news-kicker">制作方式对比</p>
    <h2>同一条赛道，不同的生产方式</h2><p>真人短剧依靠演员与现场拍摄，AI 漫剧更多使用生成式工具参与画面和声音制作。成本与周期需要结合具体作品判断。</p></div>
    <div class="comparison-scroll"><table class="news-table"><thead><tr><th>维度</th><th>真人短剧</th><th>AI 漫剧</th></tr></thead>
    <tbody><tr><th>制作方式</th><td>演员拍摄、现场调度、后期剪辑</td><td>生成式画面、配音、人工筛选与后期</td></tr>
    <tr><th>主要人员</th><td>演员、导演、摄影、场务、剪辑等</td><td>编剧、美术或提示词人员、剪辑、配音等</td></tr>
    <tr><th>内容来源</th><td>原创剧本或 IP 改编</td><td>网络文学、故事 IP 或原创设定</td></tr>
    <tr><th>生产特点</th><td>依赖现场拍摄和人员协作</td><td>更依赖数字工具和后期整合</td></tr>
    <tr><th>成本与周期</th><td>需结合具体作品判断</td><td>需结合具体团队和工具判断</td></tr></tbody></table></div></div></section>
  ${panel('production', '生产优势认知 · 多选', '受访者看重哪些生产优势？', '82.14% 的受访者选择了生产周期短、产能高、供给量大，75% 选择了制作成本更低、降低 IP 改编门槛。这是受访者的看法，并非实际制作成本或周期统计。')}
  <section class="news-divider wine" id="after"><p class="news-kicker">03 观看之后</p>
    <h2>观看之后，我们<em>留下了什么？</em></h2><p>效率与娱乐价值之外，问卷也记录了受访者对剧情记忆、内容质量和创作边界的感受。</p>
  </section>
  ${panel('memory', '观看记忆 · 单选', '观看之后，我们记住了什么？', '39.29% 的受访者记得核心反转和爽点，但细节容易模糊；能完整复述主线、人物关系和关键伏笔的占 7.14%。')}
  ${panel('homogeneity', '内容同质化 · 单选', '套路化是普遍感受吗？', '53.57% 认为模板化、套路化是行业普遍问题；35.71% 认为部分作品套路严重，但仍有少量差异化作品。', 'wine')}
  ${panel('defects', '观看障碍 · 多选', 'AI 生成带来了哪些观看障碍？', '在本次调查中，受访者主要提到人物表情、动作和配音等问题。67.86% 选择了人物表情僵硬、动作违和、AI 感强。')}
  ${panel('outlook', '行业态度 · 单选', '对 AI 漫剧的未来怎么看？', '看好与持中立态度的受访者各占 42.86%；3.57% 不太看好，10.71% 没有持续关注意愿。', 'wine')}
  ${panel('improvements', '改进方向 · 多选', '效率提高，也带来新的边界问题', '完善版权审核与 IP 授权、提升画面配音动作质量，均有 67.86% 的受访者选择。鼓励原创和约束低俗内容各获 50% 的选择。')}
  <section class="time-tool scene wine"><div class="time-grid"><div><p class="news-kicker">个人时间体验</p>
    <h2>你把多少时间交给了短剧？</h2><p class="time-note">根据你的输入估算观看时长，不代表问卷或平台统计。</p></div>
    <div class="time-controls"><label>平均每天观看 <output id="hoursOutput">2.0</output> 小时
      <input id="hoursRange" type="range" min="0" max="12" step="0.5" value="2"></label>
    <label>每周观看 <output id="daysOutput">5</output> 天<input id="daysRange" type="range" min="0" max="7" step="1" value="5"></label>
    <div class="time-results" aria-live="polite"><div><strong id="weeklyHours">10</strong><span>小时 / 周</span></div>
      <div><strong id="monthlyHours">43</strong><span>小时 / 月（4.3 周）</span></div>
      <div><strong id="yearlyHours">520</strong><span>小时 / 年（52 周）</span></div>
      <div class="day-result"><strong id="yearlyDays">21.7</strong><span>个 24 小时日 / 年</span></div></div></div></div></section>
  <section class="news-end wine"><p>AI 漫剧带来的不只是更快的生产方式，也是一场关于观看、原创和内容边界的讨论。</p></section>`
}

export function bindCharts() {
  document.querySelectorAll('.survey-chart').forEach(figure => {
    figure.querySelectorAll('button.chart-row').forEach(button => button.addEventListener('click', () => {
      figure.querySelectorAll('button.chart-row').forEach(row => {
        row.classList.toggle('selected', row === button)
        row.setAttribute('aria-pressed', String(row === button))
      })
      const value = Number(button.dataset.count)
      const angle = value / N * 100
      figure.querySelector('.survey-pie').style.setProperty('--pie', 'conic-gradient(' + button.dataset.color + ' 0% ' + angle + '%, #dfd3c3 ' + angle + '% 100%)')
      figure.querySelector('.pie-center strong').textContent = percent(value)
    }))
  })
}
