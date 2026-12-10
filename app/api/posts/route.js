import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { guard } from '../../../lib/auth'
import { set } from '../../../lib/store'
const str = (v, n) => String(v == null ? '' : v).slice(0, n)
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)
export async function PUT(req) {
  const g = guard(); if (g) return g
  const b = await req.json().catch(() => null)
  if (!Array.isArray(b)) return NextResponse.json({ error: 'Bad data' }, { status: 400 })
  const used = new Set(), posts = []
  for (const x of b.slice(0, 100)) {
    const id = str(x.id, 20).replace(/[^\w-]/g, '') || crypto.randomUUID().slice(0, 8)
    const title = str(x.title, 150).trim(), body = str(x.body, 10000)
    if (!title && !body.trim()) continue
    let slug = slugify(str(x.slug, 60)) || slugify(title) || 'post'
    if (used.has(slug)) slug += '-' + id
    used.add(slug)
    const d = new Date(x.date)
    posts.push({ id, slug, title: title || 'Untitled', excerpt: str(x.excerpt, 300).trim(), body, image: /^\/api\/img\/[\w-]+$/.test(x.image || '') ? x.image : '', date: isNaN(d) ? new Date().toISOString() : d.toISOString(), published: !!x.published })
  }
  try { await set('posts', posts) } catch { return NextResponse.json({ error: 'Could not save. On Vercel, connect Upstash Redis (see README).' }, { status: 500 }) }
  return NextResponse.json({ ok: true, posts })
}
