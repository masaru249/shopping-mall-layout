import type { Metadata, Viewport } from 'next'
import { Noto_Serif_KR, Noto_Sans_KR } from 'next/font/google'

import './globals.css'

const _notoSerif = Noto_Serif_KR({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-serif',
})

const _notoSans = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'MAISON - Premium Lifestyle',
  description: '40대 남성을 위한 프리미엄 라이프스타일 셀렉트샵',
}

export const viewport: Viewport = {
  themeColor: '#1f1b16',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className={`${_notoSerif.variable} ${_notoSans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
