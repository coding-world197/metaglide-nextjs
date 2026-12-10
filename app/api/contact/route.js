import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { get, set } from '../../../lib/store'
import { sendContactEmail } from '../../../lib/mail'
const s = (v, n) => String(v || '').trim().slice(0, n)
const hits = new Map()
export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for') || 'x', now = Date.now()
  const h = (hits.get(ip) || []).filter((t) => now - t < 36e5)
  if (h.length >= 8) return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 })
  h.push(now); hits.set(ip, h)
  const f = await req.formData().catch(() => null)
  if (!f) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const m = { id: crypto.randomUUID(), date: new Date().toISOString(), name: s(f.get('n'), 100).replace(/[\r\n]+/g, ' '), email: s(f.get('email'), 150), service: s(f.get('s'), 60), message: s(f.get('m'), 3000) }
  if (!m.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.email)) return NextResponse.json({ error: 'Please enter your name and a valid email' }, { status: 400 })
  const [saved, mailed] = await Promise.all([
    (async () => { try { const list = (await get('messages')) || []; list.unshift(m); await set('messages', list.slice(0, 200)); return true } catch (e) { console.error('Could not save message', e); return false } })(),
    sendContactEmail(m)
  ])
  if (!saved && !mailed) return NextResponse.json({ error: 'Could not send right now' }, { status: 500 })
  return NextResponse.json({ ok: true })
}
