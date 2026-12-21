import { bindChapterThree } from './chapter-three.js'
import { bindChapterTwo } from './chapter-two.js'
import { bindChapterOne } from './chapter-one.js'
import { bindCharts } from './survey.js'

bindCharts()
bindChapterOne()
bindChapterTwo()
bindChapterThree()

const progress = document.querySelector('#progressBar')
let pending = false
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  if (progress) progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%'
  pending = false
}
window.addEventListener('scroll', () => {
  if (!pending) { pending = true; requestAnimationFrame(updateProgress) }
}, { passive: true })
window.addEventListener('resize', updateProgress)
updateProgress()

const wall = document.querySelector('#coverWall')
const covers = [...document.querySelectorAll('.cover-card')]
// CSS URLs stored inside custom properties resolve against the emitting stylesheet.
// Resolve each public poster against the current page URL so both Vite preview and
// the GitHub Pages project subpath load the same local image assets.
covers.forEach(cover => {
  const poster = cover.dataset.posterSrc
  if (poster) cover.style.setProperty('--poster-image', `url("${new URL(poster, window.location.href).href}")`)
})
const posterDialog = document.querySelector('#posterDialog')
const photoDialog = document.createElement('dialog')
photoDialog.className = 'photo-dialog'
photoDialog.setAttribute('aria-label', '新闻图片预览')
photoDialog.innerHTML = '<form method="dialog"><button class="poster-dialog-close" aria-label="关闭图片预览">×</button></form><img alt="">'
document.body.append(photoDialog)
photoDialog.addEventListener('click', event => { if (event.target === photoDialog) photoDialog.close() })
const sceneDialog = document.createElement('dialog')
sceneDialog.className = 'scene-dialog'
sceneDialog.setAttribute('aria-label', '模拟分镜放大预览')
sceneDialog.innerHTML = '<form method="dialog"><button class="poster-dialog-close" aria-label="关闭分镜预览">×</button></form><div class="scene-dialog-art"></div><p>模拟分镜示意 · 非实时 AI 生成</p>'
document.body.append(sceneDialog)
sceneDialog.addEventListener('click', event => { if (event.target === sceneDialog) sceneDialog.close() })
document.querySelector('#sceneIllustration')?.addEventListener('click', () => {
  sceneDialog.querySelector('.scene-dialog-art').innerHTML = document.querySelector('#sceneIllustration').innerHTML
  sceneDialog.showModal()
})
document.querySelectorAll('.three-photo img').forEach(image => {
  image.tabIndex = 0
  image.setAttribute('role', 'button')
  image.setAttribute('aria-label', '放大查看新闻图片')
  const open = () => {
    photoDialog.querySelector('img').src = image.currentSrc || image.src
    photoDialog.querySelector('img').alt = image.alt
    photoDialog.showModal()
  }
  image.addEventListener('click', open)
  image.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open() } })
})
let active = 0
function focusCover(index) {
  active = (index + covers.length) % covers.length
  covers.forEach((cover, i) => {
    cover.classList.toggle('is-active', i === active)
    cover.setAttribute('aria-pressed', String(i === active))
  })
}
focusCover(0)
covers.forEach((cover, index) => cover.addEventListener('click', () => {
  focusCover(index)
  if (posterDialog) {
    const image = posterDialog.querySelector('img')
    image.src = new URL(cover.dataset.posterSrc, window.location.href).href
    image.alt = '虚构 AI 漫剧封面：' + cover.querySelector('strong').textContent
    posterDialog.querySelector('h2').textContent = cover.querySelector('strong').textContent
    posterDialog.querySelector('.poster-dialog-genre').textContent = cover.querySelector('i').textContent
    posterDialog.showModal()
  }
}))
posterDialog?.addEventListener('click', event => { if (event.target === posterDialog) posterDialog.close() })

// The phone is a self-contained, fictional short-drama feed. Wheel and touch
// gestures are consumed inside the phone so they cannot scroll the article.
const feed = document.querySelector('#heroFeed')
const feedViewport = document.querySelector('#feedViewport')
const feedScenes = [...document.querySelectorAll('[data-feed-scene]')]
const feedProgress = document.querySelector('#feedProgress')
const feedEpisode = document.querySelector('#feedEpisode')
const feedTitle = document.querySelector('#feedTitle')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
let feedIndex = 0
let feedStart = 0
let feedFrame = 0
let touchStart = null
let wheelLock = 0
function animateFeed(now) {
  const progress = Math.min(1, (now - feedStart) / 7600)
  if (feedProgress) feedProgress.style.transform = 'scaleX(' + progress + ')'
  if (progress >= 1) { showFeed(feedIndex + 1); return }
  feedFrame = requestAnimationFrame(animateFeed)
}
function showFeed(index) {
  if (!feedScenes.length) return
  feedIndex = (index + feedScenes.length) % feedScenes.length
  feedScenes.forEach((scene, i) => {
    const current = i === feedIndex
    scene.classList.toggle('is-current', current)
    scene.setAttribute('aria-hidden', String(!current))
  })
  if (feedEpisode) feedEpisode.textContent = String(feedIndex + 1).padStart(2, '0') + ' / ' + String(feedScenes.length).padStart(2, '0')
  if (feedTitle) feedTitle.textContent = feedScenes[feedIndex].querySelector('strong')?.textContent || ''
  cancelAnimationFrame(feedFrame)
  if (feedProgress) feedProgress.style.transform = 'scaleX(0)'
  if (!reducedMotion) {
    feedStart = performance.now()
    feedFrame = requestAnimationFrame(animateFeed)
  }
}
document.querySelector('#feedNext')?.addEventListener('click', () => showFeed(feedIndex + 1))
document.querySelector('#feedPrev')?.addEventListener('click', () => showFeed(feedIndex - 1))
feed?.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') { event.preventDefault(); showFeed(feedIndex + 1) }
  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { event.preventDefault(); showFeed(feedIndex - 1) }
})
feed?.addEventListener('wheel', event => {
  event.preventDefault()
  if (Math.abs(event.deltaY) < 20 || performance.now() < wheelLock) return
  wheelLock = performance.now() + 520
  showFeed(feedIndex + (event.deltaY > 0 ? 1 : -1))
}, { passive: false })
feedViewport?.addEventListener('pointerdown', event => {
  if (event.target.closest('button')) return
  touchStart = { y: event.clientY, x: event.clientX }
  feedViewport.setPointerCapture?.(event.pointerId)
})
feedViewport?.addEventListener('pointerup', event => {
  if (!touchStart) return
  const dy = event.clientY - touchStart.y
  const dx = event.clientX - touchStart.x
  if (Math.abs(dy) > 35 && Math.abs(dy) > Math.abs(dx)) showFeed(feedIndex + (dy < 0 ? 1 : -1))
  touchStart = null
})
feedViewport?.addEventListener('pointercancel', () => { touchStart = null })
showFeed(0)

const journey = document.querySelector('#startJourney')
journey?.addEventListener('click', event => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  event.preventDefault()
  const opening = document.querySelector('#opening')
  covers.forEach((cover, i) => cover.style.setProperty('--launch-x', i % 2 ? '110vw' : '-110vw'))
  opening.classList.add('is-launching')
  window.setTimeout(() => {
    document.querySelector('#viewing')?.scrollIntoView({ behavior: 'smooth' })
    history.replaceState(null, '', '#viewing')
    window.setTimeout(() => opening.classList.remove('is-launching'), 900)
  }, 500)
})

const hours = document.querySelector('#hoursRange')
const days = document.querySelector('#daysRange')
function updateTime() {
  if (!hours || !days) return
  const h = Number(hours.value), d = Number(days.value), week = h * d
  const set = (id, value) => { document.getElementById(id).textContent = value }
  set('hoursOutput', h.toFixed(1)); set('daysOutput', d)
  set('weeklyHours', Number(week.toFixed(1)))
  set('monthlyHours', Number((week * 4.3).toFixed(1)))
  set('yearlyHours', Number((week * 52).toFixed(1)))
  set('yearlyDays', (week * 52 / 24).toFixed(1))
  set('yearlyDaysCopy', (week * 52 / 24).toFixed(1))
}
hours?.addEventListener('input', updateTime)
days?.addEventListener('input', updateTime)
updateTime()

const editorialOpeners = [...document.querySelectorAll('.editorial-opener')]
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('art-director-motion')
  const openerObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-entered'); openerObserver.unobserve(entry.target) }
  }), { threshold: .18 })
  editorialOpeners.forEach(section => openerObserver.observe(section))
} else editorialOpeners.forEach(section => section.classList.add('is-entered'))

// One-time reveals add rhythm without making content depend on repeated scroll callbacks.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealItems = document.querySelectorAll('.news-copy h2, .news-copy > p:not(.news-kicker), .industry-figures, .survey-chart, .chapter-two .scene-lab, .chapter-two .efficiency-tool, .chapter-two .industry-layout, .comparison-table')
  const animateFigures = root => root.querySelectorAll('.industry-number strong, .industry-compare strong, .market-metrics strong, .ip-stat strong').forEach(node => {
    const match = node.textContent.trim().match(/^([\d,.]+)(.*)$/)
    if (!match || node.dataset.counted) return
    node.dataset.counted = 'true'
    const finalValue = Number(match[1].replace(/,/g, ''))
    const suffix = match[2]
    const startTime = performance.now()
    const duration = 620
    const tick = now => {
      const p = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      const value = finalValue * eased
      const decimals = /\.\d/.test(match[1]) ? 1 : 0
      node.textContent = value.toFixed(decimals) + suffix
      if (p < 1) requestAnimationFrame(tick)
      else node.textContent = match[1] + suffix
    }
    requestAnimationFrame(tick)
  })
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('scroll-revealed'); animateFigures(entry.target); revealObserver.unobserve(entry.target) }
  }), { threshold: .12, rootMargin: '0px 0px -5% 0px' })
  revealItems.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', Math.min(index % 4, 3) * 70 + 'ms')
    element.classList.add('scroll-reveal')
    revealObserver.observe(element)
  })
} else document.querySelectorAll('.scroll-reveal').forEach(element => element.classList.add('scroll-revealed'))

