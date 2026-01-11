import { ChevronRight } from "lucide-react"
import Image from "next/image"

export default function YouMightLike() {
  const apps = [
    {
      icon: "/mahjong.jpg",
      name: "Vita Mahjong",
      subtitle: "Large Tile Mahjong Solitaire",
      badge: "Ad",
    },
    {
      icon: "/mechanical-keyboard.png",
      name: "Copypasta Keyboard",
      subtitle: "Copy & Paste, repeat, and more",
    },
    {
      icon: "/streaming-entertainment.png",
      name: "Streamlabs: Live Streaming App",
      subtitle: "Stream Camera & Mobile Gam...",
    },
  ]

  return (
    <section className="px-4 py-4">
      <div className="max-w-[600px] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[28px] font-bold">You Might Also Like</h2>
          <ChevronRight className="w-6 h-6 text-gray-500" />
        </div>

        <div className="space-y-3">
          {apps.map((app, i) => (
            <div key={i} className="flex items-center gap-3 py-2">
              <div className="w-[60px] h-[60px] rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex-shrink-0 overflow-hidden">
                <Image
                  src={app.icon || "/placeholder.svg"}
                  alt={app.name}
                  width={60}
                  height={60}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-[15px] font-medium">{app.name}</h3>
                  {app.badge && (
                    <span className="text-[9px] text-gray-400 bg-gray-800 px-1.5 py-0.5 rounded uppercase tracking-wide">
                      {app.badge}
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-gray-400 truncate">{app.subtitle}</p>
                <p className="text-[10px] text-gray-500 mt-0.5">In-App Purchases</p>
              </div>

              <button className="bg-gray-800 text-[#007AFF] px-6 py-1.5 rounded-full text-[15px] font-semibold hover:bg-gray-700 transition-colors flex-shrink-0">
                Get
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
