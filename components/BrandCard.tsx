// components/BrandCard.tsx
import Link from 'next/link'
import type { Brand } from '@/lib/brands'

export default function BrandCard({ brand }: { brand: Brand }) {
  const isCst = brand.id === 'cst'
  const accentClass = brand.accentColor === 'red' ? 'text-jrc-red border-jrc-red' : 'text-jrc-blue border-jrc-blue'
  const hoverBorderClass = brand.accentColor === 'red' ? 'hover:border-jrc-red' : 'hover:border-jrc-blue'

  return (
    <Link
      href={brand.href}
      className={`group block border border-gray-200 rounded-lg p-6 hover:shadow-md transition-all bg-white ${hoverBorderClass}`}
    >
      <div className="mb-3">
        {isCst ? (
          <div className="inline-flex items-center gap-2">
            <span className="text-jrc-blue font-black text-2xl">CST</span>
            <div className="text-[10px] text-jrc-blue leading-tight">
              <p>중국어말하기</p>
              <p>응용능력시험</p>
            </div>
          </div>
        ) : (
          <p className="font-black text-xl text-gray-900">
            <span className={`border-b-2 ${accentClass}`}>맛있는</span>
            <span className="text-gray-800"> {brand.suffix}</span>
          </p>
        )}
      </div>
      <p className="text-sm text-jrc-muted mb-4 leading-relaxed">{brand.description}</p>
      <span className={`text-xs font-semibold group-hover:underline ${brand.accentColor === 'red' ? 'text-jrc-red' : 'text-jrc-blue'}`}>
        자세히 보기 →
      </span>
    </Link>
  )
}
