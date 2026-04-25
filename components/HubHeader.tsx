// components/HubHeader.tsx
export default function HubHeader() {
  return (
    <header className="bg-white py-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* JRC Logo: red circle with geometric accents */}
        <div className="flex-shrink-0">
          <div className="w-52 h-52 rounded-full bg-jrc-red flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
            {/* Blue triangle top-right */}
            <div
              className="absolute top-0 right-0 w-0 h-0"
              style={{
                borderLeft: '80px solid transparent',
                borderTop: '80px solid #003B8E',
              }}
            />
            {/* Yellow smaller triangle */}
            <div
              className="absolute top-0 right-0 w-0 h-0"
              style={{
                borderLeft: '40px solid transparent',
                borderTop: '40px solid #F5C400',
              }}
            />
            {/* Light blue accent circle bottom-right */}
            <div
              className="absolute bottom-6 right-4 w-16 h-16 rounded-full opacity-60"
              style={{ backgroundColor: '#B8C8E0' }}
            />
            <div className="relative z-10 text-center px-4">
              <p className="text-white font-black text-4xl leading-none tracking-tight">JRC</p>
              <p className="text-white text-xs font-bold leading-tight mt-1">GLOBAL</p>
              <p className="text-white text-xs font-bold leading-tight">EDUCATION</p>
              <p className="text-white text-xs font-bold leading-tight">GROUP</p>
            </div>
          </div>
        </div>
        {/* Tagline */}
        <div className="text-right md:ml-auto">
          <p className="text-jrc-red font-bold text-2xl md:text-3xl leading-snug">
            다양한 학습 채널을 보유한
          </p>
          <p className="text-jrc-red font-bold text-2xl md:text-3xl leading-snug">
            NO.1 외국어 교육
          </p>
          <p className="text-jrc-red font-bold text-2xl md:text-3xl leading-snug">
            전문 기관입니다
          </p>
          <div className="w-10 h-0.5 bg-jrc-red ml-auto mt-4" />
        </div>
      </div>
    </header>
  )
}
