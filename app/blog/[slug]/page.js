import { notFound } from 'next/navigation'
import Shell from '../Shell'
import { getPosts } from '../../../lib/data'
export const dynamic = 'force-dynamic'
const find = async (slug) => (await getPosts()).find((x) => x.slug === slug && x.published)
export async function generateMetadata({ params }) {
  const p = await find(params.slug)
  return { title: p ? p.title + ' – MetaGlide Marketing' : 'Not found' }
}
export default async function Post({ params }) {
  const p = await find(params.slug)
  if (!p) notFound()
  return (
    <Shell>
      <article className="art">
        <small>{new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</small>
        <h1>{p.title}</h1>
        {p.image && <img src={p.image} alt="" />}
        {p.body.split(/\n\s*\n/).map((t, i) => <p key={i}>{t}</p>)}
        <a className="btn" href="/#contact">Talk to us</a>
      </article>
    </Shell>
  )
}
