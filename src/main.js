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
let active = 0
function focusCover(index) {
  active = (index + covers.length) % covers.length
  covers.forEach((cover, i) => {
    cover.classList.toggle('is-active', i === active)
    cover.setAttribute('aria-pressed', String(i === active))
  })
}
focusCover(0)
let start = null
let moved = false
let angle = 0
wall?.addEventListener('pointerdown', event => {
  start = event.clientX
  moved = false
})
wall?.addEventListener('pointermove', event => {
  if (start === null) return
  const delta = event.clientX - start
  if (Math.abs(delta) < 12) return
  moved = true
  wall.setPointerCapture?.(event.pointerId)
  wall.style.setProperty('--view-y', Math.max(-25, Math.min(25, angle + delta * .12)) + 'deg')
  wall.style.setProperty('--view-x', Math.max(-5, Math.min(5, -delta * .025)) + 'deg')
})
function finishDrag(event) {
  if (start === null) return
  if (moved) {
    const delta = event.clientX - start
    angle = Math.max(-25, Math.min(25, angle + delta * .12))
    if (Math.abs(delta) > 25) focusCover(active + (delta < 0 ? 1 : -1))
    wall.style.setProperty('--view-x', '0deg')
  }
  start = null
}
wall?.addEventListener('pointerup', finishDrag)
wall?.addEventListener('pointercancel', finishDrag)
covers.forEach((cover, index) => cover.addEventListener('click', () => {
  if (!moved) focusCover(index)
  moved = false
}))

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
}
hours?.addEventListener('input', updateTime)
days?.addEventListener('input', updateTime)
updateTime()

