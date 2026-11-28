import { NextResponse } from 'next/server'
import { guard } from '../../../lib/auth'
import { set } from '../../../lib/store'
const str = (v, n = 2000) => String(v == null ? '' : v).slice(0, n)
export async function PUT(req) {
  const g = guard(); if (g) return g
  const b = await req.json().catch(() => null)
  if (!b || typeof b !== 'object') return NextResponse.json({ error: 'Bad data' }, { status: 400 })
  const c = {
    hero: { prefix: str(b.hero?.prefix, 200), words: (b.hero?.words || []).map((x) => str(x, 60)).slice(0, 8), text: str(b.hero?.text, 600) },
    services: (b.services || []).slice(0, 6).map((s) => ({ title: str(s.title, 80), text: str(s.text, 400), items: (s.items || []).map((x) => str(x, 80)).slice(0, 10) })),
    work: (b.work || []).slice(0, 40).map((w) => ({ id: str(w.id, 20), cat: str(w.cat, 60), title: str(w.title, 100), src: str(w.src, 200) })).filter((w) => /^(\/api\/img\/[\w-]+|\/work-\d+\.jpg)$/.test(w.src)),
    faq: (b.faq || []).slice(0, 30).map((f) => ({ q: str(f.q, 200), a: str(f.a, 1500) })),
    contact: { title: str(b.contact?.title, 150), text: str(b.contact?.text, 500), email: str(b.contact?.email, 120), phone: str(b.contact?.phone, 30) },
    whatsapp: str(b.whatsapp, 20)
  }
  await set('content', c)
  return NextResponse.json({ ok: true })
}
