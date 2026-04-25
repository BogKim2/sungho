import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import CtaBanner from '@/components/CtaBanner'

export const metadata: Metadata = {
  title: '맛있는 무료자료실 | JRC 중국어 허브',
  description: 'HSK 모의고사, 중국어 회화, CCTV 뉴스 등 무료 중국어 학습 자료.',
}

const categories = [
  {
    title: 'HSK 종합 대비',
    icon: '📝',
    items: ['HSK 1~2급 모의고사', 'HSK 3급 모의고사', 'HSK 4급 모의고사', 'HSK 5~6급 모의고사'],
  },
  {
    title: '맛있는 중국어 회화',
    icon: '🗣️',
    items: ['여행 중국어 표현', '비즈니스 회화', '일상 회화 패턴', 'CCTV 뉴스 청취'],
  },
  {
    title: '자기주도 학습',
    icon: '📚',
    items: ['일본어 기초', '스페인어 입문', '베트남어 기초', '중국어 발음 교정'],
  },
  {
    title: '커뮤니티 자료',
    icon: '💬',
    items: ['여행 중국어 게시판', '비즈니스 중국어 게시판', '한자 학습 게시판', '중국어 표현 모음'],
  },
]

export default function FreePage() {
  return (
    <main>
      <PageHero
        brandName="맛있는 무료자료실"
        tagline="HSK부터 회화까지, 무료로 시작하는 중국어 학습"
        bgColor="bg-jrc-red"
        currentSlug="free"
      />
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">무료 자료 카테고리</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <div key={cat.title} className="bg-jrc-gray rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{cat.icon}</span>
                  <h3 className="font-bold text-gray-900 text-lg">{cat.title}</h3>
                </div>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-jrc-muted">
                      <span className="text-jrc-red font-bold">›</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-jrc-muted text-sm">
            모든 자료는 회원가입 후 무료로 이용 가능합니다. 유튜브 채널 "니하오 JRC"도 함께 이용해 보세요.
          </p>
        </div>
      </section>
      <CtaBanner
        text="지금 바로 무료 자료를 다운받고 중국어 학습을 시작하세요."
        buttonLabel="무료 자료 이용하기"
        href="https://free.jrchina.com/jrchina/"
      />
    </main>
  )
}
