import './globals.css'

const siteUrl = 'https://metaglidemarketing.de5.net'

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'MetaGlide Marketing | Digital Marketing in Pakistan',
    template: '%s | MetaGlide Marketing',
  },

  description:
    'Grow your business with Meta Ads, website development and graphic design from MetaGlide Marketing. Digital marketing services for businesses in Pakistan.',

  applicationName: 'MetaGlide Marketing',

  alternates: {
    canonical: '/',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: siteUrl,
    siteName: 'MetaGlide Marketing',
    title: 'MetaGlide Marketing | Digital Marketing in Pakistan',
    description:
      'Meta Ads, web development and graphic design to help your business grow online.',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'MetaGlide Marketing',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'MetaGlide Marketing | Digital Marketing in Pakistan',
    description:
      'Meta Ads, web development and graphic design to grow your business online.',
    images: ['/logo.png'],
  },

  icons: {
    icon: '/mark.png',
    shortcut: '/mark.png',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MetaGlide Marketing',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    'Digital marketing, Meta Ads, web development and graphic design services.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Inter:wght@400;500&display=swap"
          rel="stylesheet"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c'),
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  )
}
