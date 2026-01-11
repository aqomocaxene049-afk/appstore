import { ChevronRight } from "lucide-react"

export default function WhatsNew() {
  return (
    <section className="px-4 py-4 border-gray-800">
      <div className="max-w-[600px] mx-auto">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[22px] font-bold">What&apos;s New</h2>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-[13px]">Version 310.3</span>
          <span className="text-gray-400 text-[13px]">2d ago</span>
        </div>

        <p className="text-[15px] leading-relaxed text-gray-300">
          We&apos;ve been hard at work making VOX better for you. This includes bug fixes and performance
          enhancements. For more detailed informatio <button className="text-[#007AFF]">more</button>
        </p>
      </div>
    </section>
  )
}
