import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { get, set } from '../../../lib/store'
const s = (v, n) => String(v || '').trim().slice(0, n)
export async function POST(req) {
  const f = await req.formData().catch(() => null)
  if (!f) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const m = { id: crypto.randomUUID(), date: new Date().toISOString(), name: s(f.get('n'), 100), email: s(f.get('email'), 150), service: s(f.get('s'), 60), message: s(f.get('m'), 3000) }
  if (!m.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.email)) return NextResponse.json({ error: 'Please enter your name and a valid email' }, { status: 400 })
  const list = (await get('messages')) || []
  list.unshift(m)
  await set('messages', list.slice(0, 200))
  return NextResponse.json({ ok: true })
}
