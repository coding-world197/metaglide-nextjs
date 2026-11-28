import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { guard } from '../../../lib/auth'
import { set } from '../../../lib/store'
export async function POST(req) {
  const g = guard(); if (g) return g
  const b = await req.json().catch(() => ({}))
  const d = String(b.dataUrl || '')
  if (d.length > 1.3e6 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(d))
    return NextResponse.json({ error: 'Image must be JPG, PNG or WebP and about 1 MB or smaller' }, { status: 400 })
  const id = crypto.randomUUID().slice(0, 8)
  await set('img:' + id, d)
  return NextResponse.json({ id, src: '/api/img/' + id })
}
