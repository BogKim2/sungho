// components/BrandNav.tsx
import Link from 'next/link'
import { brands } from '@/lib/brands'

export default function BrandNav({ currentSlug }: { currentSlug?: string }) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto">
        <Link
          href="/jrchina"
          className="flex-shrink-0 text-jrc-red font-bold text-sm mr-4 whitespace-nowrap"
        >
          JRC 중국어 허브
        </Link>
        {brands.map((brand) => (
          <Link
            key={brand.id}
            href={brand.href}
            className={`flex-shrink-0 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors ${
              currentSlug === brand.slug
                ? 'bg-jrc-red text-white'
                : 'text-gray-600 hover:text-jrc-red hover:bg-red-50'
            }`}
          >
            {brand.id === 'cst' ? 'CST 시험' : `맛있는 ${brand.suffix}`}
          </Link>
        ))}
      </div>
    </nav>
  )
}
