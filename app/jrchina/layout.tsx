// app/jrchina/layout.tsx
import type { Metadata } from 'next'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'JRC 중국어 교육 허브 | JRC GLOBAL EDUCATION GROUP',
  description: '다양한 학습 채널을 보유한 NO.1 외국어 교육 전문 기관 JRC의 중국어 교육 허브입니다.',
}

export default function JrchinaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {children}
      <Footer />
    </div>
  )
}
