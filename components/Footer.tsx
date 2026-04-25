// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 mt-auto">
      <div className="max-w-5xl mx-auto px-6 text-center space-y-3">
        <p className="text-white font-bold text-lg">JRC GLOBAL EDUCATION GROUP</p>
        <p className="text-sm">
          서울시 서초구 명달로 54 JRC빌딩 | 대표전화: 02-735-5010
        </p>
        <p className="text-sm">
          사업자등록번호: 214-86-48995 | 통신판매업신고: 제2009-서울서초-0102호
        </p>
        <p className="text-xs mt-4">
          © {new Date().getFullYear()} JRC Global Education Group. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
