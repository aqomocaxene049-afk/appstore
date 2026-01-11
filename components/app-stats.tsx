export default function AppStats() {
  return (
    <section className="border-b border-gray-800">
      <div className="max-w-[600px] mx-auto grid grid-cols-4 divide-x divide-gray-800">
        <div className="py-3 text-center">
          <div className="text-gray-400 text-[10px] uppercase tracking-wide mb-1">19K RATINGS</div>
          <div className="text-[22px] font-semibold mb-0.5">4.8</div>
          <div className="flex items-center justify-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-2.5 h-2.5 fill-gray-500" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
        </div>

        <div className="py-3 text-center">
          <div className="text-gray-400 text-[10px] uppercase tracking-wide mb-1">AGE</div>
          <div className="text-[22px] font-semibold mb-0.5">17+</div>
          <div className="text-gray-400 text-[10px]">Years Old</div>
        </div>

        <div className="py-3 text-center">
          <div className="text-gray-400 text-[10px] uppercase tracking-wide mb-1">CHART</div>
          <div className="text-[22px] font-semibold mb-0.5">No.7</div>
          <div className="text-gray-400 text-[10px]">Social Networking</div>
        </div>

        <div className="py-3 text-center">
          <div className="text-gray-400 text-[10px] uppercase tracking-wide mb-1">DEVELOPER</div>
          <div className="text-[22px] font-semibold mb-0.5 truncate px-2">VOX</div>
          <div className="text-gray-400 text-[10px] truncate px-2"></div>
        </div>
      </div>
    </section>
  )
}
