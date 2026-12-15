import { readFileSync } from 'node:fs'
import { extname } from 'node:path'
import Schema from '@deepseek-ai/schemastery'

export const name = 'gtl-background'
export const inject = ['webServer']

export const Config = Schema.object({
  image: Schema.string().required(),
  title: Schema.string().default('GTL · DeepSeek Harness'),
  heroText: Schema.string().default(''),
  sidebarBrand: Schema.string().default(''),
  placeholderMap: Schema.dict(Schema.string()).default({}),
  icon: Schema.string().default(''),
  fit: Schema.union(['contain', 'cover']).default('contain'),
})

const imageRoute = '/gtl-background/image'
const iconRoute = '/gtl-background/icon'
const contentTypes = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }

function readAsset(raw, label) {
  const file = new URL(raw, import.meta.url)
  if (file.protocol !== 'file:') throw new Error(`gtl-background: ${label} must be a local file path`)
  const type = contentTypes[extname(file.pathname).toLowerCase()]
  if (type === undefined) throw new Error(`gtl-background: ${label} must be JPEG, PNG, or WebP`)
  return { buffer: readFileSync(file), contentType: type }
}

export function apply(ctx, config) {
  const { buffer: image, contentType } = readAsset(config.image, 'image')
  const icon = config.icon ? readAsset(config.icon, 'icon') : undefined
  const tint = (hex, a) => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
    return `rgba(${r}, ${g}, ${b}, ${a})`
  }
  const css = `body {
    background: transparent !important;
    --dsw-static-neutral-bluish-00: ${tint('#ffffff', 0.85)} !important;
    --dsw-static-neutral-bluish-50: ${tint('#f9fafb', 0.85)} !important;
    --dsw-specific-sidebar-fill: ${tint('#f9fafb', 0.6)} !important;
    --dsw-specific-menu: #fff !important;
    --dsw-alias-bg-document-preview: #fff !important;
    --dsw-alias-bg-presentation-stage: #fff !important;
    --gtl-chat-meta: #181A1F;
  }
  .gtl-clear { background: transparent !important; }
  div[data-phase] { background: transparent !important; }
  [class*=_headline], [class*=_headline] * { color: #fff !important; }
  [data-slot="conversation.hero.brand.mark"] { display: none !important; }
  [class*=_heroWorkspaceRow], [class*=_heroWorkspaceRow] * { color: #fff !important; }
  [class*=_heroWorkspaceRow] svg path { stroke: #fff !important; }
  [class*=_pageBody] { background-color: ${tint('#ffffff', 0.88)} !important; }
  [class*=_panelHost] {
    background: rgba(255, 255, 255, 0.9) !important;
    color: #1F2937;
  }
  [class*=_heroWorkspaceRow] {
    display: inline-flex !important;
    align-items: center;
    align-self: flex-start;
    gap: 12px;
    box-sizing: border-box;
    width: fit-content !important;
    max-width: 100%;
    padding: 6px 12px !important;
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.82) !important;
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
  }
  [class*=_heroWorkspaceRow],
  [class*=_heroWorkspaceRow] * {
    color: #1F2937 !important;
  }
  [class*=_heroWorkspaceRow] svg path {
    stroke: #1F2937 !important;
  }
  .gtl-time-panel {
    position: fixed;
    z-index: 20;
    display: none;
    align-items: center;
    gap: 10px;
    box-sizing: border-box;
    padding: 6px 12px;
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.82);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #1F2937;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
    pointer-events: none;
  }
  .gtl-time-date { color: #4B5563; }
  .gtl-time-clock {
    padding-left: 10px;
    border-left: 1px solid rgba(31, 41, 55, 0.16);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-variant-numeric: tabular-nums;
  }
  div[data-phase] [class*=_composerSeat] { background: none !important; }
  div[data-phase] [class*=_header]:not([class*=_scroll] *) { background-color: ${tint('#ffffff', 0.75)} !important; }
  div[data-phase] [class*=_scroll] [class*=_markdown] {
    background-color: ${tint('#ffffff', 0.88)};
    border-radius: 12px;
    padding: 12px 16px;
    backdrop-filter: blur(4px);
  }
  div[data-phase] [class*=_scroll] [class*=_markdown],
  div[data-phase] [class*=_scroll] [class*=_markdown] * {
    color: rgb(15, 17, 21) !important;
  }
  [data-composer-input], [data-composer-input] * { color: rgb(15, 17, 21) !important; }
  [data-composer-dock]:not(:empty) {
    display: inline-flex;
    align-items: center;
    align-self: center;
    gap: 12px;
    box-sizing: border-box;
    width: fit-content;
    max-width: 100%;
    padding: 2px 10px !important;
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.78) !important;
  }
  [data-composer-dock],
  [data-composer-dock] * {
    color: #4B5563 !important;
    font-size: 11px !important;
  }
  [data-composer-card] [class*=_placeholder] { color: rgb(107, 114, 123) !important; }
  [data-composer-card] [class*=_placeholder].gtl-placeholder {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
  }
  [data-composer-card] [class*=_placeholder].gtl-placeholder::after {
    content: attr(data-gtl-placeholder);
    position: absolute;
    left: 0;
    top: 0;
    color: rgb(107, 114, 123);
    -webkit-text-fill-color: rgb(107, 114, 123);
    white-space: nowrap;
  }
  .gtl-hero-text {
    display: inline-block;
    font-size: 0 !important;
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
  }
  .gtl-hero-text::after {
    content: attr(data-gtl-text);
    display: inline-block;
    font-size: var(--gtl-hero-font-size, 28px);
    line-height: var(--gtl-hero-line-height, normal);
    color: #fff;
    -webkit-text-fill-color: #fff;
    white-space: nowrap;
  }
  .gtl-wordmark > svg { display: none !important; }
  .gtl-wordmark::after {
    content: attr(data-gtl-brand);
    font-size: 15px;
    font-weight: 700;
    margin-left: 8px;
    color: inherit;
  }
  .gtl-on-photo,
  .gtl-on-photo * {
    color: var(--gtl-chat-meta) !important;
  }
  .gtl-on-photo svg {
    color: var(--gtl-chat-meta) !important;
  }
  [data-turn-process] {
    display: inline-flex !important;
    align-items: center;
    gap: 6px;
    box-sizing: border-box;
    width: fit-content !important;
    max-width: 100%;
    height: auto;
    min-height: 0;
    margin-bottom: 6px;
    padding: 3px 10px !important;
    border: 1px solid rgba(255, 255, 255, 0.45) !important;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.82) !important;
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #1F2937 !important;
    font-size: 12px !important;
    font-weight: 500 !important;
  }
  [data-turn-process], [data-turn-process] * {
    color: #1F2937 !important;
  }
  [class*=_flowItem].gtl-aux {
    box-sizing: border-box;
    margin: 0 !important;
    padding: 2px 10px !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    border-radius: 0;
    background: rgba(255, 255, 255, 0.32) !important;
    color: #6B7280 !important;
    font-size: 11px !important;
  }
  [class*=_flowItem].gtl-aux-first {
    margin-top: 2px !important;
    border-radius: 8px 8px 0 0;
  }
  [class*=_flowItem].gtl-aux-last {
    margin-bottom: 2px !important;
    border-radius: 0 0 8px 8px;
  }
  [class*=_flowItem].gtl-aux-single {
    margin: 2px 0 !important;
    border-radius: 8px;
  }
  [class*=_flowItem].gtl-aux:not(.gtl-aux-first):not(.gtl-aux-single) {
    border-top-color: transparent !important;
  }
  [class*=_flowItem].gtl-aux,
  [class*=_flowItem].gtl-aux * {
    color: #6B7280 !important;
    font-size: 11px !important;
    line-height: 1.5;
  }
  [class*=_flowItem].gtl-aux :is(code, pre, [class*=_contentText], [class*=_command]) {
    display: block;
    max-width: 100%;
    overflow: hidden;
    color: #6B7280 !important;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10px !important;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  [class*=_actions]:not(:has([class*=_endInfo])) {
    display: inline-flex !important;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    width: fit-content !important;
    padding: 2px 8px !important;
    border: 1px solid rgba(255, 255, 255, 0.35) !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.78) !important;
  }
  [class*=_flowItem].gtl-aux-join-running {
    margin-bottom: 0 !important;
    border-bottom-color: transparent !important;
    border-bottom-right-radius: 0;
    border-bottom-left-radius: 0;
  }
  .gtl-summary-pill {
    box-sizing: border-box;
    width: fit-content;
    max-width: 100%;
    margin: 4px 0;
    padding: 4px 10px !important;
    border: 1px solid rgba(255, 255, 255, 0.35) !important;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.7) !important;
  }
  .gtl-summary-pill,
  .gtl-summary-pill * {
    color: #4B5563 !important;
    font-size: 11px !important;
    line-height: 1.5;
  }
  .gtl-running {
    box-sizing: border-box;
    margin: 2px 0 !important;
    padding: 2px 10px !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.32) !important;
    color: #6B7280 !important;
    font-size: 11px !important;
  }
  .gtl-running,
  .gtl-running * {
    color: #4B5563 !important;
    font-size: 11px !important;
  }
  .gtl-running.gtl-aux-running-connected {
    margin-top: 0 !important;
    border-top-color: transparent !important;
    border-radius: 0 0 8px 8px;
  }
  [class*=_actions]:has([class*=_endInfo]) {
    display: inline-flex !important;
    align-items: center;
    align-self: flex-start;
    margin-left: 0 !important;
    gap: 12px !important;
    box-sizing: border-box;
    width: fit-content !important;
    max-width: 100%;
    padding: 4px 14px !important;
    border: 1px solid rgba(255, 255, 255, 0.5) !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.85) !important;
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
  [class*=_actions]:has([class*=_endInfo]) button {
    color: #1F2937 !important;
    border-radius: 6px;
  }
  [class*=_actions]:has([class*=_endInfo]) button:hover {
    background: rgba(31, 41, 55, 0.08) !important;
  }
  [class*=_actions]:has([class*=_endInfo]) svg {
    color: #1F2937 !important;
    stroke-width: 1.8px;
  }
  [class*=_actions]:has([class*=_endInfo]) [class*=_endInfo] {
    gap: 10px;
    padding-left: 12px;
    border-left: 1px solid rgba(31, 41, 55, 0.16);
  }
  [class*=_actions]:has([class*=_endInfo]) [class*=_endInfo],
  [class*=_actions]:has([class*=_endInfo]) [class*=_endInfo] * {
    color: #4B5563 !important;
    font-size: 11px;
  }
  [class*=_cubeRow] { display: none !important; }
  div:has(> [class*=_cubeRow]) { display: none !important; }
  [class*=_expandedBody] {
    box-sizing: border-box;
    margin: 0 !important;
    padding: 4px 10px !important;
    border: 0 !important;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.85) !important;
    --dsw-static-neutral-bluish-00: #fff !important;
    --dsw-static-neutral-bluish-50: #fff !important;
    --dsw-alias-bg-base: #fff !important;
    --dsw-alias-bg-module-platform: #fff !important;
  }
  [class*=_expandedBody],
  [class*=_expandedBody] * {
    color: #4B5563 !important;
  }
  [class*=_expandedBody] :is(pre, code, [class*=_code], [class*=_editor], [class*=_preview], [class*=_lines], [class*=_source]) {
    background: transparent !important;
    background-image: none !important;
  }
  div[data-phase] :is(pre, [class*=_codeBlock], [class*=_codeContainer], [class*=_codeSurface]) {
    background: rgba(255, 255, 255, 0.85) !important;
    background-image: none !important;
  }
  [class*=_reasoning] {
    box-sizing: border-box;
    margin: 0 !important;
    padding: 4px 10px !important;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.85) !important;
    background-image: none !important;
    --dsw-static-neutral-bluish-00: #fff !important;
    --dsw-static-neutral-bluish-50: #fff !important;
    --dsw-alias-bg-base: #fff !important;
  }
  [class*=_reasoning],
  [class*=_reasoning] * {
    color: #4B5563 !important;
  }
  [class*=_reasoning] :is(pre, code, [class*=_markdown], [class*=_content]) {
    background: transparent !important;
    background-image: none !important;
  }
  [class*=_flowItem].gtl-aux .gtl-summary-pill,
  .gtl-running .gtl-summary-pill,
  [class*=_flowItem].gtl-aux [data-turn-process],
  .gtl-running [data-turn-process] {
    margin: 0 !important;
    padding: 0 !important;
    border-color: transparent !important;
    background: transparent !important;
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
    box-shadow: none !important;
  }
  [class*=_flowItem].gtl-aux .gtl-summary-pill,
  .gtl-running .gtl-summary-pill {
    width: auto;
  }`

  const titleScript = `(() => {
    const imageRoute = ${JSON.stringify(imageRoute)}
    const iconRoute = ${JSON.stringify(icon ? iconRoute : '')}
    const sidebarBrand = ${JSON.stringify(config.sidebarBrand ?? '').replaceAll('<', '\\u003c')}
    const layer = document.createElement('div')
    layer.style.cssText = 'position:fixed;inset:0;z-index:-2;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,0.15),rgba(255,255,255,0.15)),url("' + imageRoute + '");background-position:center;background-repeat:no-repeat;background-size:100% 100%,${config.fit};'
    document.body.prepend(layer)

    const timePanel = document.createElement('div')
    timePanel.className = 'gtl-time-panel'
    const dateLabel = document.createElement('span')
    dateLabel.className = 'gtl-time-date'
    const clockLabel = document.createElement('span')
    clockLabel.className = 'gtl-time-clock'
    const dateValue = document.createTextNode('')
    const clockValue = document.createTextNode('')
    dateLabel.append(dateValue)
    clockLabel.append(clockValue)
    timePanel.append(dateLabel, clockLabel)
    document.body.append(timePanel)

    const padTime = (value) => String(value).padStart(2, '0')
    const updateClock = () => {
      const now = new Date()
      const weekday = '日一二三四五六'[now.getDay()]
      dateValue.nodeValue = now.getFullYear() + '-' + padTime(now.getMonth() + 1) + '-' + padTime(now.getDate()) + ' 星期' + weekday
      clockValue.nodeValue = padTime(now.getHours()) + ':' + padTime(now.getMinutes()) + ':' + padTime(now.getSeconds())
    }
    updateClock()
    setInterval(updateClock, 1000)

    let heroLayoutFrame = 0
    let observedCard = null
    const layoutHeroPanels = () => {
      const row = document.querySelector('[class*=_heroWorkspaceRow]')
      const hero = row?.closest('[class*=_composerHero]')
      const card = hero?.querySelector('[data-composer-card]')
      if (!row || !card || row.getBoundingClientRect().width === 0) {
        timePanel.style.display = 'none'
        if (observedCard) {
          heroResizeObserver.disconnect()
          observedCard = null
        }
        return
      }
      if (observedCard !== card) {
        heroResizeObserver.disconnect()
        heroResizeObserver.observe(card)
        observedCard = card
      }
      const parsedMargin = parseFloat(getComputedStyle(row).marginLeft)
      const currentMargin = Number.isFinite(parsedMargin) ? parsedMargin : 0
      const delta = card.getBoundingClientRect().left - row.getBoundingClientRect().left
      if (Math.abs(delta) > 0.5) {
        row.style.marginLeft = (currentMargin + delta) + 'px'
      }
      const rowRect = row.getBoundingClientRect()
      const cardRect = card.getBoundingClientRect()
      timePanel.style.display = 'flex'
      timePanel.style.top = rowRect.top + 'px'
      timePanel.style.right = Math.max(0, document.documentElement.clientWidth - cardRect.right) + 'px'
      timePanel.style.height = rowRect.height + 'px'
    }
    const scheduleHeroLayout = () => {
      if (heroLayoutFrame) return
      heroLayoutFrame = requestAnimationFrame(() => {
        heroLayoutFrame = 0
        layoutHeroPanels()
      })
    }
    const heroResizeObserver = new ResizeObserver(scheduleHeroLayout)
    window.addEventListener('resize', scheduleHeroLayout)
    window.addEventListener('scroll', scheduleHeroLayout, true)

    const brand = ${JSON.stringify(config.title).replaceAll('<', '\\u003c')}
    const separator = ' — '
    const refreshTitle = () => {
      const current = document.title
      if (current === brand || current.endsWith(separator + brand)) return
      const split = current.lastIndexOf(separator)
      const next = split < 0 ? brand : current.slice(0, split) + separator + brand
      if (next !== current) document.title = next
    }
    new MutationObserver(refreshTitle).observe(document.head, {
      subtree: true, childList: true, characterData: true,
    })
    refreshTitle()

    const heroText = ${JSON.stringify(config.heroText ?? '').replaceAll('<', '\\u003c')}
    if (heroText) {
      const patchHero = () => {
        for (const node of document.querySelectorAll('div[data-phase] *')) {
          if (node.childElementCount === 0 && (node.textContent === '探索未至之境' || node.dataset.gtlText === heroText)) {
            if (!node.dataset.gtlText) {
              const style = getComputedStyle(node)
              node.style.setProperty('--gtl-hero-font-size', style.fontSize)
              node.style.setProperty('--gtl-hero-line-height', style.lineHeight)
            }
            node.dataset.gtlText = heroText
            node.classList.add('gtl-hero-text')
          }
        }
      }
      new MutationObserver(patchHero).observe(document.body, {
        subtree: true, childList: true, characterData: true,
      })
      patchHero()
    }

    const placeholderMap = ${JSON.stringify(config.placeholderMap ?? {}).replaceAll('<', '\\u003c')}
    const placeholderEntries = Object.entries(placeholderMap)
    if (placeholderEntries.length > 0) {
      const patchPlaceholder = () => {
        for (const node of document.querySelectorAll('[data-composer-card] [class*=_placeholder]')) {
          for (const [from, to] of placeholderEntries) {
            if (node.textContent === from || node.dataset.gtlPlaceholder === to) {
              node.dataset.gtlPlaceholder = to
              node.classList.add('gtl-placeholder')
            }
          }
        }
      }
      new MutationObserver(patchPlaceholder).observe(document.body, {
        subtree: true, childList: true, characterData: true,
      })
      patchPlaceholder()
    }

    const brandIconSvg = (svg) => {
      const box = svg.viewBox?.baseVal
      if (!box || box.width <= 0 || box.height <= 0) return
      const holder = document.createElementNS('http://www.w3.org/2000/svg', 'image')
      holder.setAttribute('href', iconRoute)
      holder.setAttribute('x', '0')
      holder.setAttribute('y', '0')
      holder.setAttribute('width', String(box.width))
      holder.setAttribute('height', String(box.height))
      svg.prepend(holder)
      svg.querySelectorAll('path').forEach(path => path.setAttribute('fill', 'transparent'))
    }

    const patchedSvgs = new WeakSet()
    const patchBrand = () => {
      for (const svg of document.querySelectorAll('svg')) {
        if (patchedSvgs.has(svg)) continue
        const paths = svg.querySelectorAll('path')
        const box = svg.viewBox?.baseVal
        if (!box) continue
        const isFish = paths.length === 1 && Math.abs(box.width - 23.16) < 0.01 && Math.abs(box.height - 17.04) < 0.01
        const isWordmark = Boolean(box) && box.width >= 100 && Math.abs(box.width / box.height - 6.5) < 0.6
        if (!isFish && !isWordmark) continue
        patchedSvgs.add(svg)
        brandIconSvg(svg)
        if (isWordmark && sidebarBrand) {
          const parent = svg.parentElement
          if (parent) {
            parent.dataset.gtlBrand = sidebarBrand
            parent.classList.add('gtl-wordmark')
          }
        }
      }
    }
    const hidePreview = () => {
      for (const node of document.querySelectorAll('div[data-phase] *')) {
        if (node.childElementCount === 0 && node.textContent === '预览版') {
          node.style.display = 'none'
        }
      }
    }
    const surfaceSelector = '[data-composer-card], [class*=_markdown], [class*=_bubble], [class*=_userRow], [class*=_userStack], [class*=_sidebarCol], [class*=_pageBody], [class*=_panelHost], [class*=_expandedBody], [class*=_reasoning], .gtl-aux, .gtl-running, .gtl-summary-pill, [data-turn-process], [class*=_actions]'
    const hasSurface = (el, stopAt) => {
      const hit = el.closest(surfaceSelector)
      if (!hit) return false
      return !stopAt || stopAt.contains(hit)
    }
    let onPhotoQueued = false
    const markOnPhoto = () => {
      if (onPhotoQueued) return
      onPhotoQueued = true
      requestAnimationFrame(() => {
        onPhotoQueued = false
        for (const scroll of document.querySelectorAll('div[data-phase] [class*=_scroll]')) {
          const stopAt = scroll.closest('div[data-phase]')
          for (const el of scroll.querySelectorAll('*')) {
            if (el.closest('[data-composer-card]')) {
              el.classList.remove('gtl-on-photo')
              continue
            }
            const isSvg = el.tagName === 'svg'
            const hasDirectText = [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim())
            const isIconOnly = !hasDirectText && el.childElementCount > 0 && !el.textContent?.trim() && el.querySelector('svg') !== null
            if (!isSvg && !hasDirectText && !isIconOnly) continue
            el.classList.toggle('gtl-on-photo', !hasSurface(el, stopAt))
          }
        }
      })
    }
    const hasClassToken = (el, token) => String(el.className).split(/\s+/).some(name => name.endsWith(token))
    const structured = new WeakSet()
    const markStructure = () => {
      for (const el of document.querySelectorAll('[class]')) {
        if (structured.has(el)) continue
        structured.add(el)
        const names = String(el.className).split(/\s+/)
        if (names.some(name => name.endsWith('_title'))) {
          if (el.closest('div[data-phase]')) el.classList.add('gtl-summary-pill')
        }
        if (names.some(name => name.endsWith('_frame') || name.endsWith('_centerCol'))) {
          el.classList.add('gtl-clear')
        } else if (names.some(name => name.endsWith('_running'))) {
          el.classList.add('gtl-running')
        }
      }
    }
    const markAuxiliaryFlows = () => {
      for (const column of document.querySelectorAll('div[data-phase] [class*=_column]')) {
        const items = [...column.querySelectorAll('[class*=_flowItem]')]
        const auxiliary = items.map((item) => {
          item.classList.remove('gtl-aux', 'gtl-aux-first', 'gtl-aux-last', 'gtl-aux-single', 'gtl-aux-join-running')
          const hasFormalContent = item.querySelector('[class*=_actions], [class*=_markdown], [class*=_userRow], [class*=_userStack], [data-turn-process]') !== null
          return Boolean(item.textContent?.trim()) && !hasFormalContent
        })
        items.forEach((item, index) => {
          if (!auxiliary[index]) return
          const first = index === 0 || !auxiliary[index - 1]
          const last = index === items.length - 1 || !auxiliary[index + 1]
          item.classList.add('gtl-aux')
          if (first && last) {
            item.classList.add('gtl-aux-single')
          } else {
            if (first) item.classList.add('gtl-aux-first')
            if (last) item.classList.add('gtl-aux-last')
          }
        })
        const running = column.querySelector('.gtl-running')
        if (running) {
          running.classList.remove('gtl-aux-running-connected')
          const lastItem = items[items.length - 1]
          if (lastItem && auxiliary[auxiliary.length - 1]) {
            lastItem.classList.add('gtl-aux-join-running')
            running.classList.add('gtl-aux-running-connected')
          }
        }
      }
    }
    const hideAppearance = () => {
      for (const cubeRow of document.querySelectorAll('[class*=_cubeRow]')) {
        const row = cubeRow.parentElement
        if (row) row.style.display = 'none'
      }
    }
    const enforceLight = () => {
      if (document.documentElement.style.colorScheme !== 'light') {
        document.documentElement.style.colorScheme = 'light'
      }
      if (document.documentElement.dataset.dsThemeSource !== 'light') {
        document.documentElement.dataset.dsThemeSource = 'light'
      }
      if (document.body.hasAttribute('data-ds-dark-theme')) {
        document.body.removeAttribute('data-ds-dark-theme')
      }
    }
    new MutationObserver(enforceLight).observe(document.body, {
      attributes: true, attributeFilter: ['data-ds-dark-theme'],
    })
    new MutationObserver(enforceLight).observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-ds-theme-source', 'style'],
    })
    enforceLight()
    const patchSteps = [patchBrand, hidePreview, markStructure, markAuxiliaryFlows, markOnPhoto, hideAppearance, scheduleHeroLayout]
    const patchAll = () => {
      for (const step of patchSteps) {
        try { step() } catch (error) { console.warn('gtl-background: patch step failed', error) }
      }
    }
    let patchTimer = 0
    const schedulePatch = () => {
      if (patchTimer) return
      patchTimer = setTimeout(() => {
        patchTimer = 0
        patchAll()
      }, 150)
    }
    new MutationObserver(schedulePatch).observe(document.body, {
      subtree: true, childList: true,
    })
    patchAll()
    setInterval(() => {
      for (const step of [markStructure, markAuxiliaryFlows, markOnPhoto]) {
        try { step() } catch (error) { console.warn('gtl-background: refresh failed', error) }
      }
    }, 3000)
  })()`

  ctx.on('webserver/index-inject', table => {
    table.push({ kind: 'style', text: css })
    table.push({ kind: 'script', placement: 'body', text: titleScript })
  })
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: imageRoute,
    handler(req, res) {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { Allow: 'GET, HEAD' })
        res.end()
        return
      }
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': image.length,
        'Cache-Control': 'no-store',
      })
      res.end(req.method === 'HEAD' ? undefined : image)
    },
  }), 'gtl-background: image route')
  if (icon) {
    ctx.effect(() => ctx.webServer.register({
      kind: 'exact',
      path: iconRoute,
      handler(req, res) {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          res.writeHead(405, { Allow: 'GET, HEAD' })
          res.end()
          return
        }
        res.writeHead(200, {
          'Content-Type': icon.contentType,
          'Content-Length': icon.buffer.length,
          'Cache-Control': 'no-store',
        })
        res.end(req.method === 'HEAD' ? undefined : icon.buffer)
      },
    }), 'gtl-background: icon route')
  }
}
