const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
export const mailOn = () => !!process.env.RESEND_API_KEY
// Sends a new website message to your inbox using Resend (resend.com)
export async function sendContactEmail(m) {
  const key = process.env.RESEND_API_KEY
  if (!key) return false
  const to = (process.env.CONTACT_TO || 'metaglidemarketing@gmail.com').split(',').map((x) => x.trim()).filter(Boolean)
  const from = process.env.CONTACT_FROM || 'MetaGlide Website <onboarding@resend.dev>'
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to, reply_to: m.email,
        subject: ('New website message from ' + m.name).slice(0, 150),
        html: `<h2>New message from your website</h2><p><b>Name:</b> ${esc(m.name)}<br><b>Email:</b> ${esc(m.email)}<br><b>Service:</b> ${esc(m.service)}</p><p>${esc(m.message || '(no message)').replace(/\n/g, '<br>')}</p><p style="color:#888">Reply to this email to answer ${esc(m.name)} directly.</p>`,
        text: `Name: ${m.name}\nEmail: ${m.email}\nService: ${m.service}\n\n${m.message || '(no message)'}`
      })
    })
    if (!r.ok) { console.error('Resend error', r.status, await r.text()); return false }
    return true
  } catch (e) { console.error('Resend failed', e); return false }
}
