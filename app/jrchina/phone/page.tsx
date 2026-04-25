import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import FeatureSection from '@/components/FeatureSection'
import CtaBanner from '@/components/CtaBanner'

export const metadata: Metadata = {
  title: '맛있는 전화외국어 | JRC 중국어 허브',
  description: '매일 20분, 원어민 강사와 1:1 전화 중국어 수업.',
}

const schedules = [
  { time: '06:00 ~ 07:00', label: '아침반' },
  { time: '07:00 ~ 09:00', label: '출근 전반' },
  { time: '12:00 ~ 14:00', label: '점심반' },
  { time: '18:00 ~ 20:00', label: '퇴근 후반' },
  { time: '20:00 ~ 23:00', label: '저녁반' },
]

const features = [
  { icon: '📞', title: '1:1 맞춤 수업', description: '원어민·한국인 강사와 매일 20분 집중 전화 수업.' },
  { icon: '⏱️', title: '시간 자유 선택', description: '아침·점심·저녁 원하는 시간대에 맞춰 수업 예약.' },
  { icon: '📈', title: '실력 진단 & 리포트', description: '매월 수업 결과를 리포트로 제공하여 성장을 확인.' },
]

export default function PhonePage() {
  return (
    <main>
      <PageHero
        brandName="맛있는 전화외국어"
        tagline="매일 20분, 원어민과 1:1 전화 중국어"
        bgColor="bg-jrc-blue"
        currentSlug="phone"
      />
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              바쁜 직장인을 위한 <span className="text-jrc-blue">전화 중국어</span>
            </h2>
            <p className="text-jrc-muted leading-relaxed">
              출퇴근길, 점심시간, 잠들기 전 — 하루 20분만 투자하세요. 원어민 강사와의 실전 대화로 자연스러운 중국어 실력을 키울 수 있습니다.
            </p>
          </div>
          <div className="max-w-lg mx-auto">
            <h3 className="font-bold text-gray-900 mb-4 text-center">수업 시간 선택</h3>
            <ul className="space-y-3">
              {schedules.map((s) => (
                <li key={s.time} className="flex items-center justify-between bg-jrc-gray px-5 py-3 rounded-lg">
                  <span className="font-semibold text-gray-900">{s.label}</span>
                  <span className="text-jrc-muted text-sm">{s.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <FeatureSection heading="전화외국어 특징" features={features} />
      <CtaBanner
        text="첫 수업은 무료! 지금 체험 신청하세요."
        buttonLabel="무료 체험 신청"
        href="https://www.phonejrc.com/jrchina/"
      />
    </main>
  )
}
