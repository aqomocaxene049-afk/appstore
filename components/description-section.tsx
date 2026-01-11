export default function DescriptionSection() {
  return (
    <section className="px-4 py-4  border-gray-800">
      <div className="max-w-[600px] mx-auto">
        {/* <div className="mb-4">
          <div className="w-full h-[140px] rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center mb-4 relative">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "url(/images/photo-2026-01-11-17-03-46-20-282-29.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "blur(10px)",
              }}
            />
            <h3
              className="text-[48px] font-black text-white uppercase tracking-tight relative z-10 text-center px-4"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              FUN AND
              <br />
              GAMES
            </h3>
          </div>
        </div> */}

        <div className="flex items-center gap-2 mb-4 text-gray-400 text-[13px]">
          {/* <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <rect x="2" y="7" width="4" height="10" rx="1" />
            <rect x="10" y="7" width="4" height="10" rx="1" />
          </svg>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <rect x="2" y="4" width="13" height="16" rx="2" />
          </svg> */}
          <span>iPhone, iPad</span>
        </div>

        <p className="text-[15px] leading-relaxed text-gray-300">
          VOX is designed for gaming and great for just chilling with friends or building a community. Customise
          your own space and gather your f <button className="text-[#007AFF]">more</button>
        </p>
      </div>
    </section>
  )
}
