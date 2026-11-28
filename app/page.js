import Script from 'next/script'
import { renderSite } from '../lib/render'
import { getContent } from '../lib/data'
export const dynamic = 'force-dynamic'
export default async function Home() {
  const html = renderSite(await getContent())
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  )
}
