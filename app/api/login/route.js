import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { sign } from '../../../lib/auth'
const tries = new Map()
const h = (s) => crypto.createHash('sha256').update(String(s ?? '')).digest()
export async function POST(req) {
  const E = process.env.ADMIN_EMAIL, P = process.env.ADMIN_PASSWORD
  if (!E || !P) return NextResponse.json({ error: 'Admin login is not set up on the server' }, { status: 500 })
  const ip = req.headers.get('x-forwarded-for') || 'local', now = Date.now()
  const t = (tries.get(ip) || []).filter((x) => now - x < 6e5)
  if (t.length >= 5) return NextResponse.json({ error: 'Too many attempts. Try again in 10 minutes.' }, { status: 429 })
  const b = await req.json().catch(() => ({}))
  const a = crypto.timingSafeEqual(h(String(b.email || '').trim().toLowerCase()), h(E.trim().toLowerCase()))
  const c = crypto.timingSafeEqual(h(b.password), h(P))
  if (!(a && c)) { t.push(now); tries.set(ip, t); return NextResponse.json({ error: 'Wrong email or password' }, { status: 401 }) }
  const res = NextResponse.json({ ok: true })
  res.cookies.set('mg_admin', sign(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 604800 })
  return res
}
