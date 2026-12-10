import { redirect } from 'next/navigation'
import { isAdmin } from '../../lib/auth'
import { getContent, getMessages, getPosts } from '../../lib/data'
import { mailOn } from '../../lib/mail'
import Dashboard from './Dashboard'
export const dynamic = 'force-dynamic'
export default async function Admin() {
  if (!isAdmin()) redirect('/admin/login')
  return <Dashboard initial={await getContent()} messages={await getMessages()} initialPosts={await getPosts()} mailOn={mailOn()} />
}
