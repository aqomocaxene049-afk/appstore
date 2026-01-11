import { ChevronRight, Star } from "lucide-react"

export default function RatingsReviews() {
  return (
    <section className="px-4 py-4 border-b border-gray-800">
      <div className="max-w-[600px] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[22px] font-bold">Ratings & Reviews</h2>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </div>

        <div className="flex items-end justify-between mb-5">
          <div className="text-[56px] font-bold leading-none">4.8</div>
          <div className="pb-2">
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gray-500 text-gray-500" />
              ))}
            </div>
            <div className="text-gray-400 text-[13px]">19K Ratings</div>
          </div>
        </div>

        <h3 className="text-[20px] font-bold mb-3">Most Helpful Reviews</h3>

        <div className="bg-gray-900 rounded-2xl p-4 mb-4">
          <h4 className="text-[17px] font-semibold mb-2">Bug</h4>
          <div className="flex items-center gap-2 mb-2">
            {[...Array(4)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-gray-500 text-gray-500" />
            ))}
            <Star className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-gray-400 text-[13px] ml-1">4y ago · dogie 22</span>
          </div>
          <p className="text-gray-300 text-[15px] leading-relaxed">
            The mobile version of vox can be said to be terrible because of one incident when I wanted to register I
            entered my email as usual, then entered my nickname and password, but then a notification came up on my
            screen if I wanted my friends to find me...
          </p>
        </div>

        <div className="mb-4">
          <div className="text-center mb-3 text-[15px] text-gray-300">Tap to Rate</div>
          <div className="flex items-center justify-center gap-4 mb-4">
            {[...Array(5)].map((_, i) => (
              <button key={i} className="hover:scale-110 transition-transform">
                <Star className="w-9 h-9 text-[#007AFF]" strokeWidth={2} />
              </button>
            ))}
          </div>
        </div>

        <button className="w-full bg-gray-900 rounded-xl py-3 mb-2 text-[#007AFF] text-[15px] font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          Write a Review
        </button>

        <button className="w-full bg-gray-900 rounded-xl py-3 text-[#007AFF] text-[15px] font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m.08 4h.01" />
          </svg>
          App Support
        </button>
      </div>
    </section>
  )
}
