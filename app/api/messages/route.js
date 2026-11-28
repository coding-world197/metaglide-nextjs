import { NextResponse } from 'next/server'
import { guard } from '../../../lib/auth'
import { get, set } from '../../../lib/store'
export async function DELETE(req) {
  const g = guard(); if (g) return g
  const id = new URL(req.url).searchParams.get('id')
  await set('messages', ((await get('messages')) || []).filter((m) => m.id !== id))
  return NextResponse.json({ ok: true })
}
