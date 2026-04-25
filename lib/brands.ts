// lib/brands.ts
export type Brand = {
  id: string
  slug: string
  suffix: string
  tagline: string
  href: string
  externalUrl: string
  description: string
  accentColor: 'red' | 'blue'
}

export const brands: Brand[] = [
  {
    id: 'global',
    slug: 'global',
    suffix: '글로벌교육',
    tagline: '기업 맞춤 중국어 교육 솔루션',
    href: '/jrchina/global',
    externalUrl: 'https://www.cyberjrc.com/jrchina/',
    description: '기업체 임직원을 위한 B2B 중국어 교육 프로그램. 방문 교육, 화상 교육, 온라인 교육 등 다양한 방식으로 제공합니다.',
    accentColor: 'red',
  },
  {
    id: 'online',
    slug: 'online',
    suffix: '인강',
    tagline: '언제 어디서나 중국어 인터넷 강의',
    href: '/jrchina/online',
    externalUrl: 'https://www.b2bjrc.com/jrchina/',
    description: '체계적인 커리큘럼으로 구성된 중국어 온라인 강의. HSK 준비부터 회화까지 수준별 강좌를 제공합니다.',
    accentColor: 'blue',
  },
  {
    id: 'books',
    slug: 'books',
    suffix: 'books',
    tagline: '검증된 중국어 교재와 학습서',
    href: '/jrchina/books',
    externalUrl: 'https://www.booksjrc.com/jrchina/',
    description: '30년 노하우가 담긴 맛있는 중국어 시리즈. 입문부터 고급까지 단계별 교재로 탄탄하게 실력을 쌓으세요.',
    accentColor: 'red',
  },
  {
    id: 'phone',
    slug: 'phone',
    suffix: '전화외국어',
    tagline: '1:1 원어민 전화 중국어 수업',
    href: '/jrchina/phone',
    externalUrl: 'https://www.phonejrc.com/jrchina/',
    description: '매일 20분, 원어민 강사와 1:1 전화 수업으로 실전 중국어 회화 실력을 키우세요.',
    accentColor: 'blue',
  },
  {
    id: 'free',
    slug: 'free',
    suffix: '무료자료실',
    tagline: 'HSK·중국어 무료 학습 자료',
    href: '/jrchina/free',
    externalUrl: 'https://free.jrchina.com/jrchina/',
    description: 'HSK 전 레벨 모의고사, 중국어 회화, CCTV 뉴스, 여행 중국어 등 다양한 무료 자료를 제공합니다.',
    accentColor: 'red',
  },
  {
    id: 'cst',
    slug: 'cst',
    suffix: 'CST',
    tagline: '중국어 말하기 능력을 공식 인증',
    href: '/jrchina/cst',
    externalUrl: 'http://www.icst.co.kr/jrchina/',
    description: '중국어 말하기 응용능력을 객관적으로 평가하는 공식 시험. 기업 채용·승진에 활용 가능한 공인 자격증입니다.',
    accentColor: 'blue',
  },
]
