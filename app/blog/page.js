import Shell from './Shell'
import { getPosts } from '../../lib/data'
export const dynamic = 'force-dynamic'
export const metadata = { title: 'Updates – MetaGlide Marketing' }
const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export default async function Blog() {
  const posts = (await getPosts()).filter((p) => p.published)
  return (
    <Shell>
      <section><div className="wrap">
        <div className="head"><h2>Latest updates</h2><p>News, tips and projects from MetaGlide Marketing.</p></div>
        {posts.length ? (
          <div className="pg">{posts.map((p) => (
            <a className="pc" key={p.id} href={'/blog/' + p.slug}>
              {p.image && <img src={p.image} alt="" />}
              <div><small>{fmt(p.date)}</small><h3>{p.title}</h3><p>{p.excerpt || p.body.slice(0, 140)}</p></div>
            </a>))}</div>
        ) : <p style={{ textAlign: 'center' }}>No updates yet. Please check back soon.</p>}
      </div></section>
    </Shell>
  )
}
