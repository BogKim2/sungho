type CtaBannerProps = {
  text: string
  buttonLabel: string
  href: string
}

export default function CtaBanner({ text, buttonLabel, href }: CtaBannerProps) {
  return (
    <section className="bg-gray-900 text-white py-14 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xl md:text-2xl font-bold leading-snug">{text}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 bg-jrc-red hover:bg-red-700 text-white font-bold px-8 py-4 rounded transition-colors"
        >
          {buttonLabel}
        </a>
      </div>
    </section>
  )
}
