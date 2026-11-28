import fs from 'fs'
import path from 'path'
const U = process.env.UPSTASH_REDIS_REST_URL, T = process.env.UPSTASH_REDIS_REST_TOKEN
const F = path.join(process.cwd(), 'data', 'db.json')
async function rest(cmd) {
  const r = await fetch(U, { method: 'POST', headers: { Authorization: 'Bearer ' + T }, body: JSON.stringify(cmd), cache: 'no-store' })
  return (await r.json()).result
}
const read = () => { try { return JSON.parse(fs.readFileSync(F, 'utf8')) } catch { return {} } }
export async function get(k) {
  if (U) return JSON.parse((await rest(['GET', k])) || 'null')
  return read()[k] ?? null
}
export async function set(k, v) {
  if (U) { await rest(['SET', k, JSON.stringify(v)]); return }
  const d = read(); d[k] = v
  fs.mkdirSync(path.dirname(F), { recursive: true }); fs.writeFileSync(F, JSON.stringify(d))
}
