import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import FeatureSection from '@/components/FeatureSection'
import CtaBanner from '@/components/CtaBanner'

export const metadata: Metadata = {
  title: '맛있는 인강 | JRC 중국어 허브',
  description: '언제 어디서나 수강 가능한 중국어 온라인 강의. HSK·회화·비즈니스 중국어.',
}

const courseCategories = [
  { label: 'HSK 1~2급', desc: '기초부터 차근차근, 한자 입문 포함' },
  { label: 'HSK 3~4급', desc: '일상 회화·독해·쓰기 통합 과정' },
  { label: 'HSK 5~6급', desc: '고급 어휘, 실전 문제풀이 집중' },
  { label: '중국어 회화', desc: '여행·일상·비즈니스 상황별 회화' },
  { label: '비즈니스 중국어', desc: '무역·협상·이메일 실무 표현' },
  { label: '어린이 중국어', desc: '재미있는 스토리텔링 유아·초등 과정' },
]

const features = [
  { icon: '📱', title: 'PC·모바일 모두 가능', description: '언제 어디서나 원하는 기기로 수강하세요.' },
  { icon: '🔁', title: '무제한 반복 수강', description: '수강 기간 내 원하는 만큼 반복해서 들을 수 있습니다.' },
  { icon: '🎓', title: '수료증 발급', description: '과정 이수 후 공식 수료증을 발급해 드립니다.' },
]

export default function OnlinePage() {
  return (
    <main>
      <PageHero
        brandName="맛있는 인강"
        tagline="언제 어디서나, 내 속도에 맞춘 중국어 온라인 강의"
        bgColor="bg-jrc-blue"
        currentSlug="online"
      />
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">강의 카테고리</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {courseCategories.map((cat) => (
              <div key={cat.label} className="border border-gray-200 rounded-lg p-5 hover:border-jrc-blue transition-colors">
                <h3 className="font-bold text-jrc-blue mb-1">{cat.label}</h3>
                <p className="text-sm text-jrc-muted">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FeatureSection heading="수강 혜택" features={features} />
      <CtaBanner
        text="지금 바로 강의를 시작해 보세요. 첫 달 무료 체험 가능합니다."
        buttonLabel="강의 보러 가기"
        href="https://www.b2bjrc.com/jrchina/"
      />
    </main>
  )
}
