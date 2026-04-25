# JRC 중국어 교육 허브 (jrchina)

JRC 글로벌 에듀케이션 그룹의 중국어 교육 서비스를 한곳에 모은 허브 사이트입니다.

## 사이트 구조

| 경로 | 브랜드 | 설명 |
|------|--------|------|
| `/jrchina` | 랜딩 허브 | JRC 6개 브랜드 소개 |
| `/jrchina/global` | 맛있는 글로벌교육 | 기업 B2B 중국어 교육 |
| `/jrchina/online` | 맛있는 인강 | HSK·회화 온라인 강의 |
| `/jrchina/books` | 맛있는 books | 중국어 교재 시리즈 |
| `/jrchina/phone` | 맛있는 전화외국어 | 1:1 전화 중국어 수업 |
| `/jrchina/free` | 맛있는 무료자료실 | HSK·회화 무료 학습 자료 |
| `/jrchina/cst` | CST 시험 | 중국어 말하기 응용능력시험 |

## 기술 스택

- **Framework:** Next.js 16 (App Router, SSG)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Font:** Noto Sans KR (Google Fonts)

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속 → `/jrchina`로 자동 리디렉트됩니다.

## 빌드

```bash
npm run build
npm start
```

## 브랜드 컬러

| 변수 | 색상 | 용도 |
|------|------|------|
| `--color-jrc-red` | `#E8002D` | 주 브랜드 컬러, 랜딩·빨간 계열 페이지 |
| `--color-jrc-blue` | `#003B8E` | 보조 브랜드 컬러, 파란 계열 페이지 |
| `--color-jrc-yellow` | `#F5C400` | 로고 악센트 |

## 디렉토리 구조

```
jrchina/
├── app/
│   ├── page.tsx                  # / → /jrchina 리디렉트
│   ├── layout.tsx                # 루트 레이아웃 (Noto Sans KR)
│   ├── globals.css               # Tailwind v4 + JRC 디자인 토큰
│   └── jrchina/
│       ├── layout.tsx            # /jrchina/* 공통 레이아웃 (Footer 포함)
│       ├── page.tsx              # 랜딩 허브
│       ├── global/page.tsx       # 맛있는 글로벌교육
│       ├── online/page.tsx       # 맛있는 인강
│       ├── books/page.tsx        # 맛있는 books
│       ├── phone/page.tsx        # 맛있는 전화외국어
│       ├── free/page.tsx         # 맛있는 무료자료실
│       └── cst/page.tsx          # CST 시험
├── components/
│   ├── HubHeader.tsx             # JRC 로고 + 태그라인
│   ├── BrandCard.tsx             # 랜딩 허브의 브랜드 카드
│   ├── BrandNav.tsx              # 스티키 브랜드 내비게이션
│   ├── PageHero.tsx              # 이너 페이지 히어로 배너
│   ├── FeatureSection.tsx        # 특징 3열 그리드
│   ├── CtaBanner.tsx             # CTA 다크 배너
│   └── Footer.tsx                # 공통 푸터
└── lib/
    └── brands.ts                 # 6개 브랜드 데이터
```
