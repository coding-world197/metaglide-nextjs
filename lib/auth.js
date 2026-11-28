import crypto from 'crypto'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
function secret() {
  const s = process.env.SESSION_SECRET
  if (!s && process.env.NODE_ENV === 'production') throw new Error('SESSION_SECRET is not set')
  return s || 'dev-only-secret'
}
const mac = (p) => crypto.createHmac('sha256', secret()).update(p).digest('hex')
export function sign() { const p = String(Date.now() + 7 * 864e5); return p + '.' + mac(p) }
export function valid(t) {
  if (!t) return false
  const [p, s] = t.split('.')
  if (!p || !s || +p < Date.now()) return false
  const e = mac(p)
  return s.length === e.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(e))
}
export function isAdmin() { return valid(cookies().get('mg_admin')?.value) }
export function guard() { return isAdmin() ? null : NextResponse.json({ error: 'Please log in again' }, { status: 401 }) }
