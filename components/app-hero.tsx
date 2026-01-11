import { Share2 } from "lucide-react"

export default function AppHero() {
  return (
    <section className="px-4 pt-4 pb-5 border-b border-gray-800">
      <div className="max-w-[600px] mx-auto flex items-start gap-4">
<div className="w-[115px] h-[115px] rounded-[25px] bg-[#5865F2] flex items-center justify-center flex-shrink-0 overflow-hidden">
  <img 
    src="/logoo.png" 
    alt="Logo Vox Casino"
    className="w-full h-full object-cover"
  />
</div>

        <div className="flex-1 min-w-0">
          <h1 className="text-[22px] font-semibold leading-tight mb-1">VOX Casiono - Best Casino</h1>
          <p className="text-gray-400 text-[13px] leading-tight mb-3">Casino, Free Money ...</p>
          <div className="flex items-center gap-3">
            <button className="bg-[#007AFF] text-white px-8 py-1.5 rounded-full text-[15px] font-semibold hover:opacity-90 transition-opacity">
              Get
            </button>
            <button className="text-[#007AFF] hover:opacity-70 transition-opacity">
              <Share2 className="w-6 h-6" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
