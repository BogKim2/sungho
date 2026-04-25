// app/jrchina/page.tsx
import HubHeader from '@/components/HubHeader'
import BrandCard from '@/components/BrandCard'
import { brands } from '@/lib/brands'

export default function JrchinaPage() {
  return (
    <>
      <HubHeader />
      <main className="max-w-5xl mx-auto px-6 py-12 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      </main>
    </>
  )
}
