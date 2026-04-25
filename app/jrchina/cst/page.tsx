import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import FeatureSection from '@/components/FeatureSection'
import CtaBanner from '@/components/CtaBanner'

export const metadata: Metadata = {
  title: 'CST 중국어말하기응용능력시험 | JRC 중국어 허브',
  description: '중국어 말하기 능력을 공식 인증하는 CST 시험 안내. 기업 채용·승진 활용 가능.',
}

const levels = [
  { level: '초급', grade: '1~2급', desc: '기본 일상 의사소통 가능 수준' },
  { level: '중급', grade: '3~4급', desc: '다양한 주제로 의견 표현 가능' },
  { level: '고급', grade: '5~6급', desc: '유창하고 정확한 고급 표현 구사' },
]

const features = [
  { icon: '🏅', title: '공인 자격 인증', description: '국내 공식 인정 자격증으로 취업·승진에 활용 가능합니다.' },
  { icon: '🎙️', title: '말하기 특화 시험', description: '읽기·쓰기 아닌 실제 말하기 능력만을 집중 평가합니다.' },
  { icon: '📅', title: '연중 시험 실시', description: '연간 정기 시험일에 응시하거나 단체 시험도 신청 가능합니다.' },
]

export default function CstPage() {
  return (
    <main>
      <PageHero
        brandName="CST 중국어말하기응용능력시험"
        tagline="중국어 말하기 능력을 객관적으로 공식 인증"
        bgColor="bg-jrc-blue"
        currentSlug="cst"
      />
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">CST란?</h2>
            <p className="text-jrc-muted leading-relaxed">
              CST(Chinese Speaking Test)는 중국어 말하기 응용능력을 평가하는 공인 시험입니다. 단순한 어휘·문법이 아닌 실제 의사소통 능력을 객관적으로 측정하여 기업 채용, 승진, 해외 파견 등 다양한 분야에서 활용됩니다.
            </p>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-5 text-center">시험 등급 안내</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {levels.map((lv) => (
              <div key={lv.level} className="border-2 border-jrc-blue rounded-xl p-6 text-center">
                <p className="text-jrc-blue font-black text-2xl mb-1">{lv.level}</p>
                <p className="text-sm font-bold text-gray-700 mb-3">{lv.grade}</p>
                <p className="text-sm text-jrc-muted">{lv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-10 px-6 bg-jrc-gray">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-xl font-bold text-gray-900 mb-5 text-center">시험 접수 안내</h3>
          <div className="bg-white rounded-xl p-6 max-w-lg mx-auto space-y-3 text-sm text-gray-700">
            <div className="flex justify-between border-b pb-3">
              <span className="text-jrc-muted">접수 방법</span>
              <span className="font-semibold">온라인 접수 (홈페이지)</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="text-jrc-muted">시험 방식</span>
              <span className="font-semibold">컴퓨터 기반 말하기 테스트 (CBT)</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="text-jrc-muted">시험 시간</span>
              <span className="font-semibold">약 30분</span>
            </div>
            <div className="flex justify-between">
              <span className="text-jrc-muted">결과 발표</span>
              <span className="font-semibold">시험 후 2주 이내</span>
            </div>
          </div>
        </div>
      </section>
      <FeatureSection heading="CST 시험의 특장점" features={features} />
      <CtaBanner
        text="CST 시험으로 당신의 중국어 실력을 공식 인증하세요."
        buttonLabel="시험 접수하기"
        href="http://www.icst.co.kr/jrchina/"
      />
    </main>
  )
}
