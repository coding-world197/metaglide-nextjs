"use client"
import { useState } from 'react'
export default function Login() {
  const [e, setE] = useState(''), [p, setP] = useState(''), [m, setM] = useState(''), [b, setB] = useState(false)
  async function go(ev) {
    ev.preventDefault(); setM(''); setB(true)
    const r = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: e, password: p }) })
    if (r.ok) { location.href = '/admin'; return }
    setB(false); setM((await r.json().catch(() => ({}))).error || 'Login failed')
  }
  return (
    <div className="lg">
      <form className="box" onSubmit={go}>
        <img src="/logo.png" alt="MetaGlide Marketing" />
        <h1>Admin login</h1>
        <label className="f"><span>Email</span><input type="email" value={e} onChange={(x) => setE(x.target.value)} required autoComplete="username" /></label>
        <label className="f"><span>Password</span><input type="password" value={p} onChange={(x) => setP(x.target.value)} required autoComplete="current-password" /></label>
        {m && <p className="err">{m}</p>}
        <button className="save" disabled={b}>{b ? 'Checking…' : 'Log in'}</button>
      </form>
    </div>
  )
}
