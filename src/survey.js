import { chapterThree, chapterThreeEnd } from './chapter-three.js'
import { chapterTwo } from './chapter-two.js'
import { chapterOne } from './chapter-one.js'

// 问卷星统计截图，28 份有效样本。数值使用人数，百分比按 28 人计算。
const N = 28
const palette = ['#a82343', '#d75b56', '#d59b57', '#82738b', '#667d82', '#9c806e', '#b9a894', '#7c555c']

export const SURVEY = {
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

const exactPercent = count => Number((count / N * 100).toFixed(2))
const percent = count => Math.round(count / N * 100) + '%'
const source = '数据来源：项目组问卷调查'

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
    return '<li data-count="' + count + '" data-exact-percent="' + exactPercent(count) + '">' + (single ? '<div class="chart-row">' + content + '</div>' :
      '<button class="chart-row' + (i === 0 ? ' selected' : '') + '" type="button" aria-pressed="' + (i === 0) + '" data-count="' + count + '" data-color="' + color + '">' + content + '</button>') + '</li>'
  }).join('')
  return '<figure class="survey-chart" data-chart="' + key + '">' +
    '<div class="pie-wrap"><div class="survey-pie" aria-hidden="true" style="--pie:' + gradient + '">' +
    '<div class="pie-center"><strong>' + (single ? '占比' : percent(rows[0][1])) + '</strong><small>' + (single ? '单选' : '选择比例') + '</small></div></div></div>' +
    '<figcaption><p class="chart-note">' + (single ? '单选 · 各项占比' : '多选 · 点选项目查看占比，各项比例之和可超过100%') + '</p>' +
    '<ul class="chart-legend">' + legend + '</ul><p class="survey-source">' + source + '</p></figcaption></figure>'
}

function panel(key, kicker, title, copy, tone = 'ivory') {
  return '<section class="news-panel ' + tone + '" id="survey-' + key + '">' +
    '<div class="news-pair"><div class="news-copy"><p class="news-kicker">' + kicker + '</p><h2>' + title + '</h2><p>' + copy + '</p></div>' +
    chart(key) + '</div></section>'
}

const timeTool = `  <section class="time-tool scene wine"><div class="time-grid"><div><p class="news-kicker">个人时间体验</p>
    <h2>你把多少时间交给了短剧？</h2><p class="time-note">根据你的输入估算观看时长，不代表问卷或平台统计。</p></div>
    <div class="time-controls"><label>平均每天观看 <output id="hoursOutput">2.0</output> 小时
      <input id="hoursRange" type="range" min="0" max="12" step="0.5" value="2"></label>
    <label>每周观看 <output id="daysOutput">5</output> 天<input id="daysRange" type="range" min="0" max="7" step="1" value="5"></label>
    <div class="time-results" aria-live="polite"><div><strong id="weeklyHours">10</strong><span>小时 / 周</span></div>
      <div><strong id="monthlyHours">43</strong><span>小时 / 月（4.3 周）</span></div>
      <div><strong id="yearlyHours">520</strong><span>小时 / 年（52 周）</span></div>
      <div class="day-result"><p class="day-core"><strong id="yearlyDays">21.7</strong><span>天</span></p><span>相当于一年中连续观看 <b id="yearlyDaysCopy">21.7</b> 个完整的 24 小时</span></div></div></div></div></section>
`

export function newsMarkup() {
  return `
  ${chapterOne()}
  ${chapterTwo(SURVEY.production)}
  ${chapterThree(chart, timeTool)}
  <section class="report-sources ivory" id="sources"><p class="news-kicker">资料来源</p><h2>资料来源与调查说明</h2>
    <details class="survey-method"><summary>调查方法与数据说明</summary>
    <p>本次项目组调查共收集28份问卷，受访者主要来自上海。第1题有5人表示未观看过红果AI漫剧，第3题和第5题仍有28人作答，相关结果保留原始统计口径。</p>
    <p>问卷属于小样本探索性调查，仅为新闻报道提供补充观察，不能代表全国用户或整个行业。文中问卷比例四舍五入至整数，单选题各项合计可能因舍入略有差异。</p></details>
    <p>各题按原始统计口径呈现，多选题各项比例之和可超过100%。</p>
    <ul><li><a href="https://www.thepaper.cn/newsDetail_forward_32923222" target="_blank" rel="noopener noreferrer">澎湃新闻《素人、明星遭 AI 短剧频繁“盗脸”，如何维权和规范？》</a></li>
    <li><a href="https://www.thepaper.cn/newsDetail_forward_32893995" target="_blank" rel="noopener noreferrer">红果短剧《桃花簪》处理声明</a></li>
    <li><a href="https://www.thepaper.cn/newsDetail_forward_34599499" target="_blank" rel="noopener noreferrer">澎湃号《丑狐》破亿 一人短剧的喜与忧</a></li>
    <li><a href="https://www.court.gov.cn/zixun/xiangqing/233181.html" target="_blank" rel="noopener noreferrer">最高法《中华人民共和国民法典》</a></li>
    <li><a href="https://www.court.gov.cn/zixun/xiangqing/511101.html" target="_blank" rel="noopener noreferrer">最高法发布《关于依法审理涉人工智能纠纷案件的意见》</a></li>
    <li><a href="https://www.jiemian.com/article/14880049.html" target="_blank" rel="noopener noreferrer">界面新闻转载《2025 年网络文学 IP 转化报告》相关报道（2026-08-05）</a></li>
    <li><a href="https://pdf.dfcfw.com/pdf/H3_AP202602131819912565_1.pdf" target="_blank" rel="noopener noreferrer">国信证券《Seedance 2.0 开启新机遇》（2026 年 2 月，第 8、20 页）</a></li>
    <li><a href="https://ep.ycwb.com/epaper/xkb/html/2026-04/20/content_1515_748833.htm" target="_blank" rel="noopener noreferrer">新快报转引 DataEye-ADX 行业版（2026-04-20）</a></li>
    <li><a href="https://finance.ifeng.com/c/8xN79QUY80P" target="_blank" rel="noopener noreferrer">《财经》红果用户规模与制作报道</a></li>
    <li><a href="https://finance.sina.cn/hkstock/gggd/2026-10-29/detail-iniwwpnz5326734.d.html?vt=4" target="_blank" rel="noopener noreferrer">新浪财经转引野村证券报告</a></li>
    <li><a href="https://www.chinanews.com/cul/2026/09-03/10689528.shtml" target="_blank" rel="noopener noreferrer">中新网红果免费漫剧 App 报道</a></li>
    <li><a href="https://www.jiemian.com/article/15183853.html" target="_blank" rel="noopener noreferrer">界面新闻 AI 短剧人格权纠纷庭审报道</a></li></ul>
  </section>
  ${chapterThreeEnd()}`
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

