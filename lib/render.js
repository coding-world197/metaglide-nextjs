import T from './template'
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const A = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'
const ICO = [
  `<svg ${A}><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>`,
  `<svg ${A}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>`,
  `<svg ${A}><path d="M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2.2-.5-1.2.3-2.3 1.6-2.3H17a4 4 0 004-4c0-5-4-9.5-9-9.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/></svg>`
]
const lines = (a) => (Array.isArray(a) ? a : []).map((x) => String(x).trim()).filter(Boolean)
const digits = (s) => String(s || '').replace(/\D/g, '')
// 03xx numbers are treated as Pakistan (+92)
const tel = (p) => { const d = digits(p); return d.startsWith('0') ? '+92' + d.slice(1) : '+' + d }
export function renderSite(c) {
  const w = lines(c.hero.words); if (!w.length) w.push('Meta ads')
  const h1 = `<h1>${esc(c.hero.prefix)} <span class="rot" id="rot">${[...w, w[0]].map((x) => `<span>${esc(x)}</span>`).join('')}</span></h1>`
  const svc = '<div class="cards">' + c.services.map((s, i) =>
    `<article class="card c${i % 3 + 1} rv${i % 3 ? ' d' + (i % 3) : ''}"><div class="ic">${ICO[i % 3]}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><ul>${lines(s.items).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')
  const cats = [...new Set(c.work.map((x) => x.cat).filter(Boolean))]
  const work = `<div class="fl rv"><button class="on" data-c="all">All</button>${cats.map((x) => `<button data-c="${esc(x)}">${esc(x)}</button>`).join('')}</div>\n<div class="wk rv">${c.work.map((x) => `<button class="wi" data-c="${esc(x.cat)}" data-t="${esc(x.title)}"><img src="${esc(x.src)}" alt="${esc(x.title)}" loading="lazy"><span>${esc(x.cat)}</span></button>`).join('')}</div>`
  const faq = c.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')
  const k = c.contact, t = esc(tel(k.phone))
  const contact = `<h2>${esc(k.title)}</h2><p>${esc(k.text)}</p><p><a href="mailto:${esc(k.email)}" style="color:#fff;font-weight:600">${esc(k.email)}</a><br><a href="tel:${t}" style="color:#fff;font-weight:600">Call us: ${esc(k.phone)}</a></p>`
  const footer = `<span>© ${new Date().getFullYear()} MetaGlide Marketing. All rights reserved.</span><a href="mailto:${esc(k.email)}">${esc(k.email)}</a> &nbsp;|&nbsp; <a href="tel:${t}">${esc(k.phone)}</a>`
  // WhatsApp floating button uses the agency contact number in international format.
  const waNumber = '923298386594'
  const map = { H1: h1, HERO_P: `<p>${esc(c.hero.text)}</p>`, SERVICES: svc, WORK: work, FAQ: faq, CONTACT: contact, FOOTER: footer, WA: waNumber }
  return T.replace(/\{\{(\w+)\}\}/g, (m, key) => (key in map ? map[key] : m))
}
