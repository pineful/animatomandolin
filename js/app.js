import { LOCALES, getContent, detectLocale, rememberLocale, hasContent, localeFromQuery } from '../i18n/index.js'
import { CONCERTS } from '../data/concerts.js'
import { ERAS } from '../data/timeline.js'
import { MEMBERS, RELATED, KO_COMPOSER, MEDIA, ONSTAGE_PERF, composerShort } from '../data/ensemble.js'

const KO = getContent('ko')
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s))
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]))

const LATEST = CONCERTS[CONCERTS.length - 1]
const NAMES_ROM = {}
MEMBERS.forEach((m) => { NAMES_ROM[m.name] = m.rom })
NAMES_ROM['남두영'] = 'Nam Dooyoung'
NAMES_ROM['서민석'] = 'Seo Minseok'

let code = 'ko'
let c = KO
let currentN = null
let wdFmt = new Intl.DateTimeFormat(c.locale, { weekday: 'short', timeZone: 'UTC' })
let timeFmt = new Intl.DateTimeFormat(c.locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })

function path(obj, key) {
  return String(key).split('.').reduce((o, k) => (o == null ? null : o[k]), obj)
}

// 번역이 비어 있으면 한국어 원문을 씁니다.
function t(key) {
  const v = path(c, key)
  if (v !== undefined && v !== null && v !== '') return v
  return path(KO, key)
}

function tv(key) {
  const v = path(c, key)
  if (v !== undefined && v !== null && v !== '') return v
  return path(KO, key)
}

function fmtDate(iso) {
  const [y, m, d] = iso.split('-')
  const dt = new Date(Date.UTC(+y, +m - 1, +d, 12))
  return `${y}. ${m}. ${d} (${wdFmt.format(dt)})`
}

function fmtTime(hhmm) {
  const [h, mi] = hhmm.split(':').map(Number)
  return timeFmt.format(new Date(Date.UTC(2000, 0, 1, h, mi)))
}

function dateTime(d) {
  return fmtDate(d.date) + ' ' + fmtTime(d.time)
}

function chairName(key, name) {
  const who = code === 'ko' ? name : (NAMES_ROM[name] || name)
  const label = key ? tv('chairs.' + key) : ''
  return label ? esc(label) + ' ' + esc(who) : esc(who)
}

function perfHTML(perf) {
  return perf.map((row) => {
    const label = row.label ? '<b>' + esc(tv('rows.' + row.label)) + '</b> ' : ''
    const items = row.chairs.map(([k, n]) => '<span class="who">' + chairName(k, n) + '</span>').join('<span class="sep">·</span>')
    return '<span class="prow">' + label + items + '</span>'
  }).join('')
}

function ticketText(tk) {
  if (!tk) return ''
  const num = tk.price.toLocaleString(c.locale)
  const tk2 = tv('ticket'); const money = tk2.before ? tk2.cur + num : num + tk2.cur
  let s = String(tv('ticket.all')).replace('{p}', money)
  if (tk.advance) s += String(tv('ticket.advance')).replace('{d}', tk.advance)
  return s
}

function num(n) {
  const map = (c.archive && c.archive.nums) || c.nums || {}
  return map[n] || n
}

function cardLabel(n) {
  return String(t('archive.cardN')).replace('{n}', num(n))
}

function concertTitle(d) {
  const sub = (c.concertSub && c.concertSub[d.n]) || d.sub
  return sub || cardLabel(d.n)
}

function concertNote(d) {
  if (c.concertNote && c.concertNote[d.n]) return c.concertNote[d.n]
  return d.note || ''
}

function summary(d) {
  const names = []
  d.parts.forEach((p) => p.works.forEach((w) => {
    if (w.brk) return
    const s = composerShort(w.c)
    if (s && names.indexOf(s) < 0) names.push(s)
  }))
  const top = names.slice(0, 3).map((s) => (code === 'ko' ? (KO_COMPOSER[s] || s) : s))
  return top.join(' · ') + (names.length > 3 ? t('archive.etc') : '')
}

function link(text, href) {
  return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(text) + '</a>'
}

// 연혁·활동 항목에 붙는 작은 유튜브 링크. 항목 날짜를 함께 읽어 줍니다.
function ytLink(id, href) {
  return '<a class="ar-yta" href="' + esc(href) + '" target="_blank" rel="noopener" aria-label="' +
    esc(id + ' · ' + t('archive.ytItem')) + '"><span class="tri" aria-hidden="true"></span>YouTube</a>'
}

/* ───────── 정적 문구 */

function fillStatic() {
  $$('[data-i18n]').forEach((el) => {
    const v = t(el.dataset.i18n)
    if (v == null) return
    if (Array.isArray(v)) el.innerHTML = v.map(esc).join('<br>')
    else el.textContent = v
  })
  $$('[data-i18n-html]').forEach((el) => {
    const v = t(el.dataset.i18nHtml)
    if (v != null) el.innerHTML = v
  })
  $$('[data-i18n-alt]').forEach((el) => {
    const v = t(el.dataset.i18nAlt)
    if (v != null) el.alt = v
  })
  $$('[data-i18n-aria]').forEach((el) => {
    const v = t(el.dataset.i18nAria)
    if (v != null) el.setAttribute('aria-label', v)
  })
}

/* ───────── 첫 화면 */

function renderHero() {
  $('#seal-date').textContent = dateTime(LATEST)
  $('#seal-venue').textContent = path(c, 'venues.' + LATEST.venue) || LATEST.venue
  $('#m-bill').innerHTML = esc(dateTime(LATEST)) + '<br>' + esc(path(c, 'venues.' + LATEST.venue)) + ' · ' + esc(cardLabel(LATEST.n))
  $('#billstrip').innerHTML = t('hero.bill').map((it) =>
    '<div class="it"><small>' + esc(it.k) + '</small><span>' + esc(it.v) + '</span></div>').join('')
}

function renderAbout() {
  $('#about-facts').innerHTML = t('about.facts').map(([k, v]) =>
    '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('')
}

/* ───────── 프로그램 */

function renderProgramme() {
  $('#prog-meta').textContent = dateTime(LATEST) + ' · ' + (path(c, 'venues.' + LATEST.venue) || LATEST.venue)
  const list = (items) => items.map((m) =>
    '<li' + (m.enc ? ' class="enc"' : '') + '><span class="n">' + esc(m.n) + '</span>' +
    '<span class="t">' + esc(m.t) + '</span><span class="dots"></span>' +
    (m.c ? '<span class="c">' + esc(m.c) + '</span>' : '') + '</li>').join('')
  $('#mvt-1').innerHTML = list(t('prog.mvt1'))
  $('#mvt-2').innerHTML = list(t('prog.mvt2'))
  $('#prog-perf').innerHTML = perfHTML(ONSTAGE_PERF)
}

/* ───────── 영상 */

function renderMedia() {
  const tracks = t('media.tracks')
  $('#media-tracks').innerHTML = MEDIA.map((m, i) => {
    const k = tracks[i] || {}
    return '<li><a href="' + esc(m.href) + '" target="_blank" rel="noopener">' +
      '<span class="n">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="t">' + esc(k.t || '') + (k.sub ? '<small>' + esc(k.sub) + '</small>' : '') + '</span>' +
      '<span class="y">' + esc(m.year) + '</span></a></li>'
  }).join('')
  const note = t('media.note')
  const anchor = '<a href="https://soundcloud.com/pineful/sets/2026-03-14-2026-excerpts" target="_blank" rel="noopener">' + esc(t('media.noteLink')) + '</a>'
  const el = $('.media-note')
  el.innerHTML = String(note).replace('{A}', anchor)
}

/* ───────── 아카이브 */

function renderArchive() {
  $('#arch-aside').innerHTML = t('archive.aside')
  $('#ar-gal').innerHTML = CONCERTS.map((d) => {
    const title = concertTitle(d)
    const aria = title + ' — ' + t('ui.more')
    return '<button class="ar-card" type="button" data-n="' + d.n + '" aria-haspopup="dialog" aria-label="' + esc(aria) + '">' +
      '<span class="ar-mount"><img src="' + esc(d.poster) + '" alt="' + esc(String(t('archive.posterAlt')).replace('{n}', num(d.n))) + '" loading="lazy" decoding="async"></span>' +
      '<span class="ar-cap">' +
      '<span class="yr">' + d.year + '</span>' +
      '<span class="rn">' + esc(cardLabel(d.n)) + '</span>' +
      '<span class="ttl">' + esc((d.sub || (c.concertSub && c.concertSub[d.n])) ? concertTitle(d) : summary(d)) + '</span>' +
      '<span class="cmp">' + esc(path(c, 'forms.' + d.form)) + '</span>' +
      '</span><span class="ar-plus" aria-hidden="true"></span></button>'
  }).join('')

  const tabNames = t('archive.tabs')
  $('#ar-tabs').innerHTML = ERAS.map((e, i) =>
    '<button class="ar-tab' + (i === 0 ? ' is-on' : '') + '" type="button" role="tab" id="ar-tab-' + i +
    '" aria-controls="ar-era-' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) +
    '" data-era="' + i + '">' + esc(tabNames[i]) + '<em>' + e.from + '–' + e.to + '</em></button>').join('')

  $('#ar-panels').innerHTML = ERAS.map((e, i) => {
    const rows = (items) => items.map(([id, txt, cv, yt]) =>
      '<li' + (cv ? ' class="cv"' : '') + '><span class="td">' + esc(id) + '</span><span class="tx">' +
      esc((c.tl && c.tl[id]) || txt) +
      (yt ? ytLink(id, yt) : '') + '</span></li>').join('')
    return '<div class="ar-panel' + (i === 0 ? ' is-on' : '') + '" id="ar-era-' + i + '" role="tabpanel" aria-labelledby="ar-tab-' + i + '" data-era="' + i + '">' +
      '<div class="ar-col"><h4>' + esc(t('archive.hist')) + '</h4><ul class="ar-list">' + rows(e.hist) + '</ul>' +
      '<p class="ar-stat"><span>' + esc(t('archive.statC')) + '<b>' + e.stats.concerts + '</b></span>' +
      '<span>' + esc(t('archive.statP')) + '<b>' + e.stats.posters + '</b></span>' +
      '<span>' + esc(t('archive.statA')) + '<b>' + e.stats.acts + '</b></span></p></div>' +
      '<div class="ar-col"><h4>' + esc(t('archive.acts')) + '</h4><ul class="ar-list">' + rows(e.acts) + '</ul>' +
      '<p class="ar-tnote">' + esc(t('archive.tnote')) + '</p></div></div>'
  }).join('')

  const yt = '<a href="https://www.youtube.com/@animatomandolin" target="_blank" rel="noopener">' + esc(t('archive.ytLabel')) + '</a>'
  $('.ar-note span').innerHTML = String(t('archive.note')).replace('{A}', yt)

  bindArchive()
}

/* ───────── 단원 */

function renderMembers() {
  $('#credits').innerHTML = MEMBERS.map((m, i) => {
    const tr = (c.members.m && c.members.m[i]) || KO.members.m[i]
    const ds = String(tr.ds).replace(/\{L(\d)\}/g, (all, n) => {
      const l = m.links[+n]
      return l ? link(tr.links[+n], l[1]) : ''
    })
    return '<div class="cr"><span class="idx">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<div class="nm">' + esc(m.name) + '<small>' + esc(m.rom) + '</small></div>' +
      '<div class="inst">' + esc(tr.inst) + '</div>' +
      '<div class="ds">' + ds + '</div></div>'
  }).join('')

  $('#parts').innerHTML = t('members.parts').map((p) => '<span>' + esc(p) + '</span>').join('') +
    '<span class="note">' + esc(t('members.partsNote')) + '</span>'

  $('#related').innerHTML = '<span class="rl">' + esc(t('members.relatedLabel')) + '</span>' +
    RELATED.map(([k, href]) => link(path(c, 'members.related.' + k), href)).join('<span class="sep">·</span>')

  observeReveal()
}

/* ───────── 아카이브 모달·탭 */

function renderConcertProgramme(parts, into) {
  into.innerHTML = ''
  parts.forEach((part, pi) => {
    const box = document.createElement('div')
    box.className = 'part'
    const label = part.label
    if (part.label) {
      const l = document.createElement('span')
      l.className = 'part-lbl'
      l.textContent = label
      box.appendChild(l)
    }
    part.works.forEach((w) => {
      if (w.brk) {
        const b = document.createElement('p')
        b.className = 'brk'
        b.innerHTML = '<span>' + esc(t('archive.intermission')) + '</span>'
        box.appendChild(b)
        return
      }
      const work = document.createElement('div')
      work.className = 'work'
      const wk = document.createElement('div')
      wk.className = 'wk'
      const cmp = document.createElement('span')
      cmp.className = 'cmp'
      cmp.textContent = w.c
      const ttl = document.createElement('span')
      ttl.className = 'ttl'
      ttl.textContent = code === 'ko' ? w.t : (w.te || w.t)
      wk.appendChild(cmp)
      wk.appendChild(ttl)
      work.appendChild(wk)
      const mv = code === 'ko' ? w.m : (w.me || w.m)
      if (mv && mv.length) {
        const ul = document.createElement('ul')
        ul.className = 'mv'
        mv.forEach((m) => { const li = document.createElement('li'); li.textContent = m; ul.appendChild(li) })
        work.appendChild(ul)
      }
      box.appendChild(work)
    })
    into.appendChild(box)
  })
}

function openConcert(n, dialog) {
  const d = CONCERTS.find((x) => x.n === +n)
  if (!d) return
  currentN = d.n
  $('#ar-dimg').src = d.poster
  refreshConcert(d.n)
  dialog.showModal()
  document.documentElement.classList.add('ar-lock')
  $('.ar-dbody').scrollTop = 0
}

// 현재 언어로 모달 내용을 다시 그립니다.
function refreshConcert(n) {
  const d = CONCERTS.find((x) => x.n === +n)
  if (!d) return
  const img = $('#ar-dimg')
  img.alt = String(t('archive.posterAlt')).replace('{n}', num(d.n))
  $('#ar-dkick').textContent = d.year + ' · ' + cardLabel(d.n)
  $('#ar-dtitle').textContent = concertTitle(d)

  const rows = [
    [t('lbl.date'), dateTime(d)],
    [t('lbl.venue'), path(c, 'venues.' + d.venue) || d.venue],
    [t('lbl.form'), path(c, 'forms.' + d.form)],
  ]
  const tk = ticketText(d.ticket)
  if (tk) rows.push([t('lbl.admission'), tk])
  $('#ar-dspec').innerHTML = rows.map(([k, v]) =>
    '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('')

  // 부(部) 라벨은 언어별 사전이 있으면 그것을, 없으면 데이터의 한국어 라벨을 씁니다.
  const labels = (c.partLabel && c.partLabel[d.n]) || null
  const parts = d.parts.map((p, i) => Object.assign({}, p, { label: (labels && labels[i]) || p.label, n: d.n }))
  renderConcertProgramme(parts, $('#ar-dprog'))

  const perf = $('#ar-dperf')
  if (d.perf.length) {
    perf.hidden = false
    perf.innerHTML = '<b>' + esc(t('lbl.perform')) + '</b>' + perfHTML(d.perf)
  } else {
    perf.hidden = true
  }

  const note = concertNote(d)
  const src = $('#ar-dsrc')
  if (note) {
    src.hidden = false
    src.innerHTML = '<b>' + esc(t('lbl.record')) + '</b>' + esc(note)
  } else {
    src.hidden = true
  }

  const yt = $('#ar-dyt')
  if (d.playlist) {
    yt.hidden = false
    yt.href = 'https://www.youtube.com/playlist?list=' + d.playlist
  } else {
    yt.hidden = true
  }
}

function bindArchive() {
  const dlg = $('#ar-dlg')
  $$('.ar-card').forEach((btn) => {
    btn.addEventListener('click', () => openConcert(btn.dataset.n, dlg))
  })
  const tabs = $$('.ar-tab')
  const panels = $$('.ar-panel')
  const select = (i) => {
    tabs.forEach((tb, j) => {
      const on = j === i
      tb.classList.toggle('is-on', on)
      tb.setAttribute('aria-selected', on ? 'true' : 'false')
      tb.tabIndex = on ? 0 : -1
    })
    panels.forEach((p, j) => p.classList.toggle('is-on', j === i))
  }
  tabs.forEach((tb, i) => {
    tb.addEventListener('click', () => select(i))
    tb.addEventListener('keydown', (e) => {
      let k = null
      if (e.key === 'ArrowRight') k = (i + 1) % tabs.length
      if (e.key === 'ArrowLeft') k = (i - 1 + tabs.length) % tabs.length
      if (e.key === 'Home') k = 0
      if (e.key === 'End') k = tabs.length - 1
      if (k !== null) { e.preventDefault(); select(k); tabs[k].focus() }
    })
  })
}

/* ───────── 등장 애니메이션 */

function observeReveal() {
  if (!('IntersectionObserver' in window)) return
  const els = $$('.about-in, .sec-head, .prog-head, .prog-body, .perf, .media-grid, .people-band, .cr, .parts, .credits')
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    })
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 })
  els.forEach((el, i) => {
    if (el.dataset.rv === undefined) {
      el.setAttribute('data-rv', '')
      el.style.setProperty('--d', Math.min(i % 5, 4) * 80 + 'ms')
    }
    io.observe(el)
  })
}

/* ───────── 언어 */

const SITE_URL = 'https://animatomandolin.kr/'

function canonicalUrl() {
  const q = localeFromQuery()
  return q && q !== 'ko' ? SITE_URL + '?lang=' + q : SITE_URL
}

function apply() {
  const html = document.documentElement
  html.lang = c.htmlLang
  html.setAttribute('data-lang', c.code)
  document.title = c.meta.title
  const desc = $('meta[name="description"]')
  if (desc) desc.setAttribute('content', c.meta.desc)
  const ogLocale = $('meta[property="og:locale"]')
  if (ogLocale) ogLocale.setAttribute('content', c.meta.ogLocale)
  // 대표 주소(canonical·og:url)를 화면 언어에 맞춥니다 — hreflang·sitemap 과 같은 규칙.
  // 주소에 언어 지정(?lang=)이 없으면 대표 주소는 루트(/) 그대로입니다.
  const selfUrl = canonicalUrl()
  const canonical = $('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', selfUrl)
  const ogUrl = $('meta[property="og:url"]')
  if (ogUrl) ogUrl.setAttribute('content', selfUrl)
  fillStatic()
  if (currentN && $('#ar-dlg').open) refreshConcert(currentN)
  renderHero()
  renderAbout()
  renderProgramme()
  renderMedia()
  renderArchive()
  renderMembers()
}

function buildLangSelect() {
  const sel = $('#lang-select')
  sel.innerHTML = LOCALES.map((l) =>
    '<option value="' + l.code + '" lang="' + l.htmlLang + '">' + l.label + '</option>').join('')
  sel.addEventListener('change', () => setLang(sel.value, true))
}

function setLang(next, push) {
  if (!hasContent(next)) return
  code = next
  c = getContent(next)
  wdFmt = new Intl.DateTimeFormat(c.locale, { weekday: 'short', timeZone: 'UTC' })
  timeFmt = new Intl.DateTimeFormat(c.locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })
  if (push) {
    const u = new URL(location.href)
    if (next === 'ko') u.searchParams.delete('lang')
    else u.searchParams.set('lang', next)
    history.replaceState(null, '', u.toString())
  }
  apply()
  rememberLocale(next)
  $('#lang-select').value = next
}

/* ───────── 시작 */

buildLangSelect()
const start = detectLocale()
code = start
c = getContent(start)
wdFmt = new Intl.DateTimeFormat(c.locale, { weekday: 'short', timeZone: 'UTC' })
timeFmt = new Intl.DateTimeFormat(c.locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })
apply()
$('#lang-select').value = start
rememberLocale(start)

// 상단 바 스크롤 상태
const hdr = $('#top')
const onScroll = () => hdr.classList.toggle('on', window.scrollY > 30)
onScroll()
addEventListener('scroll', onScroll, { passive: true })

// 모달 닫기
const dlg = $('#ar-dlg')
$('#ar-dclose').addEventListener('click', () => dlg.close())
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close() })
dlg.addEventListener('close', () => document.documentElement.classList.remove('ar-lock'))
