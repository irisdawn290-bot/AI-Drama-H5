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
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)')
try {
  if ('IntersectionObserver' in window && !motionPreference.matches) {
    document.documentElement.classList.add('art-director-motion')
    const openerObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-entered'); openerObserver.unobserve(entry.target) }
    }), { threshold: .08, rootMargin: '0px 0px -4% 0px' })
    editorialOpeners.forEach(section => openerObserver.observe(section))
  } else editorialOpeners.forEach(section => section.classList.add('is-entered'))
} catch (_) { editorialOpeners.forEach(section => section.classList.add('is-entered')) }

// Reveal individual editorial elements as they enter the actual viewport. A low
// threshold works for tall blocks on narrow phones, without locking page scroll.
const revealSelector = [
  '.editorial-opener .news-kicker', '.opener-heading h2', '.opener-heading > p', '.opener-heading > small', '.opener-visual',
  '.news-copy h2', '.news-copy > p:not(.news-kicker)', '.news-copy .key-figures', '.news-copy .chapter-source', '.news-copy .survey-source',
  '.industry-figures', '.chapter-chart', '.survey-chart', '.chapter-bridge', '.chapter-two-inner > .news-kicker',
  '.chapter-two-inner > h2', '.chapter-two-prose > *', '.chapter-two .ip-stat', '.chapter-two .production-explorer',
  '.chapter-two .scene-lab', '.chapter-two .efficiency-tool', '.chapter-two .industry-layout', '.chapter-two .comparison-table',
  '.chapter-two .market-stat', '.chapter-two .survey-support', '.chapter-two .chapter-transition', '.chapter-two .chapter-next',
  '.three-block > h3', '.three-block > p:not(.three-source):not(.three-note)', '.three-block > .three-source',
  '.three-block > .three-note', '.three-evidence', '.three-explorer', '.time-ring-tool', '.case-compare', '.three-quote',
  '.report-sources > *', '[data-finale-reveal]'
].join(',')
const revealItems = [...document.querySelectorAll(revealSelector)]
const counterSelector = [
  '.industry-number strong', '.industry-compare strong', '.market-metrics strong', '.ip-stat strong', '.key-figures strong',
  '.survey-chart .chart-row b', '.chapter-chart [data-option] strong'
].join(',')
function animateFigures(root) {
  const candidates = root.matches?.(counterSelector) ? [root, ...root.querySelectorAll(counterSelector)] : [...root.querySelectorAll(counterSelector)]
  candidates.forEach(node => {
    if (node.dataset.counted) return
    const original = node.textContent.trim()
    const match = original.match(/^(.*?)([\d,]+(?:\.\d+)?)(.*)$/)
    if (!match) return
    node.dataset.counted = 'true'
    const [, prefix, rawNumber, suffix] = match
    const finalValue = Number(rawNumber.replace(/,/g, ''))
    const decimals = (rawNumber.split('.')[1] || '').length
    const width = node.getBoundingClientRect().width
    if (width > 0) { node.style.display = 'inline-block'; node.style.minWidth = width + 'px'; node.style.fontVariantNumeric = 'tabular-nums' }
    const startTime = performance.now()
    const duration = 950
    const tick = now => {
      const p = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      node.textContent = prefix + (finalValue * eased).toFixed(decimals) + suffix
      if (p < 1) requestAnimationFrame(tick)
      else node.textContent = original
    }
    requestAnimationFrame(tick)
  })
}
if (motionPreference.matches) {
  revealItems.forEach(element => element.classList.add('scroll-revealed'))
} else if ('IntersectionObserver' in window) {
  try {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-revealed')
        animateFigures(entry.target)
        revealObserver.unobserve(entry.target)
      }
    }), { threshold: .08, rootMargin: '0px 0px -4% 0px' })
    revealItems.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', Math.min(index % 4, 3) * 90 + 'ms')
      element.classList.add('scroll-reveal')
      revealObserver.observe(element)
    })
  } catch (_) { revealItems.forEach(element => element.classList.add('scroll-revealed')) }
} else revealItems.forEach(element => element.classList.add('scroll-revealed'))

