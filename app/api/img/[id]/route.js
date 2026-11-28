import { get } from '../../../../lib/store'
export async function GET(req, { params }) {
  const d = await get('img:' + String(params.id).replace(/[^\w-]/g, ''))
  const m = /^data:(image\/\w+);base64,(.*)$/.exec(d || '')
  if (!m) return new Response('Not found', { status: 404 })
  return new Response(Buffer.from(m[2], 'base64'), { headers: { 'Content-Type': m[1], 'Cache-Control': 'public, max-age=31536000, immutable' } })
}
