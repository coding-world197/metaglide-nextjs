export default function Shell({ children }) {
  return (
    <>
      <header><div className="wrap"><nav>
        <a className="logo" href="/"><img src="/logo.png" alt="MetaGlide Marketing" height="46" /></a>
        <a className="btn" href="/#contact">Get a free consultation</a>
      </nav></div></header>
      <main>{children}</main>
      <footer><div className="wrap"><span>© {new Date().getFullYear()} MetaGlide Marketing. All rights reserved.</span><a href="/">Back to website</a></div></footer>
    </>
  )
}
