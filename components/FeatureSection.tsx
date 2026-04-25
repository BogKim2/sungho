type Feature = {
  icon: string
  title: string
  description: string
}

type FeatureSectionProps = {
  heading: string
  features: Feature[]
}

export default function FeatureSection({ heading, features }: FeatureSectionProps) {
  return (
    <section className="py-14 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{heading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="text-center p-6 bg-jrc-gray rounded-lg">
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-jrc-muted leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
