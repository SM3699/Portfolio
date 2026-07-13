import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from 'next-themes'
import './globals.css'

export const metadata: Metadata = {
  title: 'Suraj Sukhadev Mane - Full Stack Developer',
  description: 'Full Stack Developer with expertise in React, Angular, Node.js, and ASP.NET. Explore my projects, skills, and experience.',
  keywords: ['Full Stack Developer', 'React', 'Angular', 'Node.js', 'ASP.NET', 'Portfolio', 'Engineer'],
  authors: [{ name: 'Suraj Sukhadev Mane' }],
  openGraph: {
    title: 'Suraj Sukhadev Mane - Full Stack Developer',
    description: 'Full Stack Developer with expertise in React, Angular, Node.js, and ASP.NET.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suraj Sukhadev Mane - Full Stack Developer',
    description: 'Full Stack Developer with expertise in React, Angular, Node.js, and ASP.NET.',
  },
  generator: 'Suraj Mane',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/SuRushiLogo.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
