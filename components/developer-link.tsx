import { ChevronRight } from "lucide-react"

export default function DeveloperLink() {
  return (
    <section className="px-4 py-3  border-gray-800">
      <div className="max-w-[600px] mx-auto">
        <button className="w-full flex items-center justify-between group">
          <div>
            <div className="text-[#007AFF] text-[15px] text-left">VOX, Inc.</div>
            <div className="text-gray-400 text-[13px] text-left">Developer</div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-gray-400 transition-colors" />
        </button>
      </div>
    </section>
  )
}
