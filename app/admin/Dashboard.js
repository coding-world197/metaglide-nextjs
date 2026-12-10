"use client"
import { useState } from 'react'
const TABS = ['Website text', 'Services', 'Our work', 'FAQ', 'Messages', 'Posts']
async function api(url, method, body) {
  const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j.error || 'Something went wrong')
  return j
}
function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image(), u = URL.createObjectURL(file)
    img.onload = () => {
      const k = Math.min(1, 900 / img.width), c = document.createElement('canvas')
      c.width = img.width * k; c.height = img.height * k
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => rej(new Error('Could not read this image'))
    img.src = u
  })
}
const F = ({ l, v, on, rows, hint }) => (
  <label className="f"><span>{l}</span>
    {rows ? <textarea rows={rows} value={v} onChange={(e) => on(e.target.value)} /> : <input value={v} onChange={(e) => on(e.target.value)} />}
    {hint && <small>{hint}</small>}
  </label>
)
export default function Dashboard({ initial, messages, initialPosts, mailOn }) {
  const [c, setC] = useState(initial), [tab, setTab] = useState(0), [msgs, setMsgs] = useState(messages), [note, setNote] = useState(''), [posts, setPosts] = useState(initialPosts || []), [pn, setPn] = useState('')
  const up = (fn) => setC((p) => { const n = structuredClone(p); fn(n); return n })
  async function save() {
    setNote('Saving…')
    try { await api('/api/content', 'PUT', c); setNote('Saved ✓ Your website is updated') } catch (e) { setNote(e.message) }
  }
  async function add(ev) {
    const f = ev.target.files[0]; if (!f) return
    setNote('Uploading…')
    try {
      const r = await api('/api/upload', 'POST', { dataUrl: await shrink(f) })
      up((n) => { n.work.push({ id: r.id, cat: 'Graphic Design', title: 'New project', src: r.src }) })
      setNote('Image added. Edit its title and category, then press Save changes.')
    } catch (e) { setNote(e.message) }
    ev.target.value = ''
  }
  async function delMsg(id) {
    if (!confirm('Delete this message?')) return
    await api('/api/messages?id=' + id, 'DELETE'); setMsgs((m) => m.filter((x) => x.id !== id))
  }
  const upP = (i, k, v) => setPosts((p) => p.map((x, j) => (j === i ? { ...x, [k]: v } : x)))
  async function savePosts() {
    setPn('Saving…')
    try { const r = await api('/api/posts', 'PUT', posts); setPosts(r.posts); setPn('Saved ✓ Published posts are now on your website') } catch (e) { setPn(e.message) }
  }
  async function postImg(i, ev) {
    const f = ev.target.files[0]; if (!f) return
    setPn('Uploading…')
    try { const r = await api('/api/upload', 'POST', { dataUrl: await shrink(f) }); upP(i, 'image', r.src); setPn('Image added. Press Save posts.') } catch (e) { setPn(e.message) }
    ev.target.value = ''
  }
  async function out() { await fetch('/api/logout', { method: 'POST' }); location.href = '/admin/login' }
  return (
    <div className="ad">
      <header className="ah"><img src="/mark.png" alt="" /><b>MetaGlide Admin</b><i /><a href="/" target="_blank">View website ↗</a><button onClick={out}>Log out</button></header>
      <nav className="tabs">{TABS.map((t, i) => <button key={t} className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>{t}{i === 4 && msgs.length ? ` (${msgs.length})` : ''}</button>)}</nav>
      <main className="am">
        {tab < 4 && <div className="bar2"><button className="save" onClick={save}>Save changes</button><span>{note}</span></div>}
        {tab === 0 && <>
          <h3>Top of the website</h3>
          <F l="Headline start" v={c.hero.prefix} on={(v) => up((n) => { n.hero.prefix = v })} />
          <F l="Rotating words (one per line)" rows={4} v={c.hero.words.join('\n')} on={(v) => up((n) => { n.hero.words = v.split('\n') })} />
          <F l="Intro text" rows={3} v={c.hero.text} on={(v) => up((n) => { n.hero.text = v })} />
          <h3>Contact details</h3>
          <F l="Contact heading" v={c.contact.title} on={(v) => up((n) => { n.contact.title = v })} />
          <F l="Contact text" rows={2} v={c.contact.text} on={(v) => up((n) => { n.contact.text = v })} />
          <F l="Email" v={c.contact.email} on={(v) => up((n) => { n.contact.email = v })} />
          <F l="Phone number" v={c.contact.phone} on={(v) => up((n) => { n.contact.phone = v })} />
          <F l="WhatsApp number" v={c.whatsapp} on={(v) => up((n) => { n.whatsapp = v })} hint="With country code, e.g. 923298386594. Leave empty to hide the WhatsApp button." />
        </>}
        {tab === 1 && c.services.map((s, i) => (
          <div className="cd" key={i}><h3>Service {i + 1}</h3>
            <F l="Title" v={s.title} on={(v) => up((n) => { n.services[i].title = v })} />
            <F l="Description" rows={2} v={s.text} on={(v) => up((n) => { n.services[i].text = v })} />
            <F l="Points (one per line)" rows={5} v={s.items.join('\n')} on={(v) => up((n) => { n.services[i].items = v.split('\n') })} />
          </div>))}
        {tab === 2 && <>
          <label className="save up">+ Add image<input type="file" accept="image/*" hidden onChange={add} /></label>
          <div className="wg">{c.work.map((w, i) => (
            <div className="cd" key={w.id + i}>
              <img src={w.src} alt="" />
              <F l="Title" v={w.title} on={(v) => up((n) => { n.work[i].title = v })} />
              <F l="Category" v={w.cat} on={(v) => up((n) => { n.work[i].cat = v })} hint="Same spelling = same filter button" />
              <button className="del" onClick={() => up((n) => { n.work.splice(i, 1) })}>Remove</button>
            </div>))}</div>
        </>}
        {tab === 3 && <>
          {c.faq.map((f, i) => (
            <div className="cd" key={i}>
              <F l="Question" v={f.q} on={(v) => up((n) => { n.faq[i].q = v })} />
              <F l="Answer" rows={3} v={f.a} on={(v) => up((n) => { n.faq[i].a = v })} />
              <button className="del" onClick={() => up((n) => { n.faq.splice(i, 1) })}>Remove</button>
            </div>))}
          <button className="save" onClick={() => up((n) => { n.faq.push({ q: '', a: '' }) })}>+ Add question</button>
        </>}
        {tab === 4 && <p className="mn">{mailOn ? 'Email alerts are ON: every new message is also sent to your email.' : 'Email alerts are OFF. Add RESEND_API_KEY to turn them on (see README).'}</p>}
        {tab === 4 && (msgs.length ? msgs.map((m) => (
          <div className="cd" key={m.id}>
            <b>{m.name}</b> · <a href={'mailto:' + m.email}>{m.email}</a>
            <small> · {m.service} · {new Date(m.date).toLocaleString()}</small>
            <p>{m.message || '(no message)'}</p>
            <button className="del" onClick={() => delMsg(m.id)}>Delete</button>
          </div>)) : <p>No messages yet. Messages sent from your contact form appear here.</p>)}
        {tab === 5 && <>
          <div className="bar2">
            <button className="save" onClick={() => setPosts((p) => [{ id: Math.random().toString(36).slice(2, 10), title: '', excerpt: '', body: '', image: '', date: new Date().toISOString(), published: false }, ...p])}>+ New post</button>
            <button className="save" onClick={savePosts}>Save posts</button><span>{pn}</span>
          </div>
          {posts.length === 0 && <p>No posts yet. Press “+ New post”, write something, tick “Published” and press Save posts.</p>}
          {posts.map((p, i) => (
            <div className="cd" key={p.id}>
              <F l="Title" v={p.title} on={(v) => upP(i, 'title', v)} />
              <F l="Short summary (optional)" rows={2} v={p.excerpt} on={(v) => upP(i, 'excerpt', v)} />
              <F l="Post text" rows={8} v={p.body} on={(v) => upP(i, 'body', v)} hint="Leave an empty line between paragraphs." />
              {p.image && <img src={p.image} alt="" />}
              <label className="save up">{p.image ? 'Change image' : '+ Add image'}<input type="file" accept="image/*" hidden onChange={(e) => postImg(i, e)} /></label>
              <label className="f"><span><input type="checkbox" checked={!!p.published} onChange={(e) => upP(i, 'published', e.target.checked)} style={{ width: 'auto', marginRight: 8 }} />Published (visible on the website)</span></label>
              <small>{new Date(p.date).toLocaleString()}</small>
              <button className="del" onClick={() => { if (confirm('Delete this post?')) setPosts((all) => all.filter((_, j) => j !== i)) }}>Delete</button>
            </div>))}
        </>}
      </main>
    </div>
  )
}
