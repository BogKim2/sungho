import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import FeatureSection from '@/components/FeatureSection'
import CtaBanner from '@/components/CtaBanner'

export const metadata: Metadata = {
  title: '맛있는 글로벌교육 | JRC 중국어 허브',
  description: '기업 맞춤 중국어 교육 솔루션. B2B 방문교육, 화상교육, 온라인 교육을 제공합니다.',
}

export default function GlobalPage() {
  const features = [
    { icon: '🏢', title: '기업 맞춤 커리큘럼', description: '업종·직급·수준에 맞는 맞춤형 중국어 교육 과정을 설계해 드립니다.' },
    { icon: '👨‍🏫', title: '전문 강사진', description: '원어민 및 한국인 전문 강사가 현장에서 직접 지도하는 고품질 수업입니다.' },
    { icon: '📊', title: '학습 관리 시스템', description: '수강 현황, 출결, 성취도를 실시간으로 관리하는 LMS를 제공합니다.' },
    { icon: '🌐', title: '다양한 교육 방식', description: '방문 교육, 화상 교육, 온라인 자기주도 학습 등 유연한 방식을 선택하세요.' },
    { icon: '📜', title: 'HSK 공식 시험 대비', description: 'HSK 1~6급 전 레벨 대비 과정으로 직원 어학 능력을 공식 인증받으세요.' },
    { icon: '🤝', title: 'B2B 전담 서비스', description: '전담 매니저가 계약부터 운영까지 원스톱으로 지원합니다.' },
  ]

  return (
    <main>
      <PageHero
        brandName="맛있는 글로벌교육"
        tagline="기업 맞춤 중국어 교육 솔루션"
        bgColor="bg-jrc-red"
        currentSlug="global"
      />
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              왜 <span className="text-jrc-red">맛있는 글로벌교육</span>인가?
            </h2>
            <p className="text-jrc-muted leading-relaxed">
              30년 이상의 외국어 교육 노하우를 바탕으로, 수백여 기업의 임직원 중국어 교육을 담당해 왔습니다. 현장 중심의 실용 중국어로 비즈니스 역량을 강화하세요.
            </p>
          </div>
        </div>
      </section>
      <FeatureSection heading="교육 서비스 특징" features={features} />
      <section className="py-14 px-6 bg-jrc-gray">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">도입 절차</h2>
          <ol className="flex flex-col md:flex-row gap-4">
            {[
              { step: '01', title: '상담 신청', desc: '전화 또는 온라인으로 교육 요건 상담' },
              { step: '02', title: '수준 진단', desc: '수강생 레벨 테스트 및 니즈 파악' },
              { step: '03', title: '커리큘럼 설계', desc: '맞춤형 교육 과정 및 일정 확정' },
              { step: '04', title: '교육 진행', desc: '전문 강사 배정 및 수업 시작' },
              { step: '05', title: '성과 관리', desc: '정기 평가 및 결과 보고서 제출' },
            ].map((item) => (
              <li key={item.step} className="flex-1 bg-white rounded-lg p-5 text-center">
                <span className="text-jrc-red font-black text-lg block mb-2">STEP {item.step}</span>
                <strong className="block text-gray-900 mb-1">{item.title}</strong>
                <p className="text-xs text-jrc-muted">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBanner
        text="기업 교육 도입을 검토 중이신가요? 전담 팀이 친절히 안내해 드립니다."
        buttonLabel="도입 문의하기"
        href="https://www.cyberjrc.com/jrchina/"
      />
    </main>
  )
}
