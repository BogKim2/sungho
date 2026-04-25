import BrandNav from '@/components/BrandNav'

type PageHeroProps = {
  brandName: string
  tagline: string
  bgColor?: string
  currentSlug?: string
}

export default function PageHero({
  brandName,
  tagline,
  bgColor = 'bg-jrc-red',
  currentSlug,
}: PageHeroProps) {
  return (
    <>
      <BrandNav currentSlug={currentSlug} />
      <div className={`${bgColor} text-white py-16 px-6`}>
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-black leading-tight">{brandName}</h1>
          <p className="mt-3 text-lg md:text-xl opacity-90">{tagline}</p>
        </div>
      </div>
    </>
  )
}
