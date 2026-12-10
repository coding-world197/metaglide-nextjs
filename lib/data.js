import { get } from './store'
import defaults from './defaults.json'
export async function getContent() {
  let c = {}
  try { c = (await get('content')) || {} } catch {}
  return { ...defaults, ...c, hero: { ...defaults.hero, ...c.hero }, contact: { ...defaults.contact, ...c.contact } }
}
export async function getPosts() {
  try { return ((await get('posts')) || []).sort((a, b) => new Date(b.date) - new Date(a.date)) } catch { return [] }
}
export async function getMessages() {
  try { return (await get('messages')) || [] } catch { return [] }
}
