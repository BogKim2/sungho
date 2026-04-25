import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import FeatureSection from '@/components/FeatureSection'
import CtaBanner from '@/components/CtaBanner'

export const metadata: Metadata = {
  title: '맛있는 books | JRC 중국어 허브',
  description: '30년 노하우의 맛있는 중국어 교재 시리즈. 입문부터 고급까지.',
}

const seriesList = [
  { title: '맛있는 중국어 회화', levels: 'Level 1~5', desc: '단계별 회화 완성' },
  { title: '맛있는 비즈니스 중국어', levels: '상·하권', desc: '실무 중국어 필수 교재' },
  { title: '맛있는 HSK', levels: '1급~6급', desc: 'HSK 완벽 대비 시리즈' },
  { title: '맛있는 여행 중국어', levels: '단권', desc: '여행 필수 표현 총망라' },
  { title: '맛있는 어린이 중국어', levels: '1~4권', desc: '스토리 중심 유아 교재' },
  { title: '맛있는 중국어 문법', levels: '기초·심화', desc: '체계적인 문법 정리' },
]

const features = [
  { icon: '✍️', title: '현장 검증 교재', description: '실제 수업에서 수년간 검증된 커리큘럼을 교재에 담았습니다.' },
  { icon: '🎧', title: 'MP3 무료 제공', description: '교재 구매 시 원어민 음성 MP3를 무료로 다운로드할 수 있습니다.' },
  { icon: '📦', title: '빠른 배송', description: '주문 다음날 출고, 전국 빠른 배송으로 빠르게 학습을 시작하세요.' },
]

export default function BooksPage() {
  return (
    <main>
      <PageHero
        brandName="맛있는 books"
        tagline="30년 노하우가 담긴 중국어 교재 시리즈"
        bgColor="bg-jrc-red"
        currentSlug="books"
      />
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">교재 시리즈</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {seriesList.map((book) => (
              <div key={book.title} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="bg-jrc-red h-1.5" />
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1">{book.title}</h3>
                  <span className="text-xs text-jrc-red font-semibold">{book.levels}</span>
                  <p className="text-sm text-jrc-muted mt-2">{book.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FeatureSection heading="맛있는 books만의 강점" features={features} />
      <CtaBanner
        text="마음에 드는 교재를 지금 바로 주문하세요."
        buttonLabel="교재 구매하기"
        href="https://www.booksjrc.com/jrchina/"
      />
    </main>
  )
}
