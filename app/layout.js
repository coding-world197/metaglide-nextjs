import './globals.css'
export const metadata = {
  title: 'MetaGlide Marketing – Effortless Digital Growth',
  description: 'Meta ads, web development and graphic design to grow your business online.',
  icons: { icon: '/mark.png' }
}
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
