import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Get Your $100 Crumbl Gift Card - Free Offer',
  description: 'Complete a quick survey and unlock your $100 Crumbl gift card. Limited time offer for cookie lovers!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Lato:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
