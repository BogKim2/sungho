import type { Metadata } from 'next'
import { Noto_Sans_KR } from 'next/font/google'
import './globals.css'

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-noto-sans-kr',
})

export const metadata: Metadata = {
  title: 'JRC 중국어 교육 허브 | JRC GLOBAL EDUCATION GROUP',
  description: '다양한 학습 채널을 보유한 NO.1 외국어 교육 전문 기관, JRC 글로벌 에듀케이션 그룹의 중국어 학습 허브입니다.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
