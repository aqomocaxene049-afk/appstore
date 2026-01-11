import { ChevronLeft } from "lucide-react"

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
      <div className="flex items-center justify-between px-4 py-2 max-w-[600px] mx-auto">
        <div className="flex items-center gap-3">
          <button className="text-[#007AFF] hover:opacity-70 transition-opacity">
            <ChevronLeft className="w-7 h-7" strokeWidth={2.5} />
          </button>
          <span className="text-[#007AFF] text-[17px]">Назад</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-[#5865F2] flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
              <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09c-.01-.02-.04-.03-.07-.03c-1.5.26-2.93.71-4.27 1.33c-.01 0-.02.01-.03.02c-2.72 4.07-3.47 8.03-3.1 11.95c0 .02.01.04.03.05c1.8 1.32 3.53 2.12 5.24 2.65c.03.01.06 0 .07-.02c.4-.55.76-1.13 1.07-1.74c.02-.04 0-.08-.04-.09c-.57-.22-1.11-.48-1.64-.78c-.04-.02-.04-.08-.01-.11c.11-.08.22-.17.33-.25c.02-.02.05-.02.07-.01c3.44 1.57 7.15 1.57 10.55 0c.02-.01.05-.01.07.01c.11.09.22.17.33.26c.04.03.04.09-.01.11c-.52.31-1.07.56-1.64.78c-.04.01-.05.06-.04.09c.32.61.68 1.19 1.07 1.74c.03.01.06.02.09.01c1.72-.53 3.45-1.33 5.25-2.65c.02-.01.03-.03.03-.05c.44-4.53-.73-8.46-3.1-11.95c-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.83 2.12-1.89 2.12z" />
            </svg>
          </div>
          <button className="bg-[#007AFF] text-white px-6 py-1.5 rounded-full text-[15px] font-semibold hover:opacity-90 transition-opacity">
            Open
          </button>
        </div>
      </div>

      {/* iOS Status Bar Mock */}
      <div className="absolute top-0 left-0 right-0 h-11 flex items-center justify-between px-6 text-white text-[15px] font-semibold pointer-events-none">
        <span>17:02</span>
        <div className="flex items-center gap-1">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <rect x="2" y="6" width="4" height="12" rx="1" />
            <rect x="8" y="4" width="4" height="14" rx="1" />
            <rect x="14" y="2" width="4" height="16" rx="1" />
            <rect x="20" y="1" width="4" height="17" rx="1" />
          </svg>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 9l11 6L23 9M12 21V15" />
          </svg>
          <div className="w-6 h-3 border-2 border-white rounded-sm relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-1.5 bg-white -right-1" />
            <div className="bg-yellow-400 h-full w-3/4 rounded-sm" />
          </div>
        </div>
      </div>
    </header>
  )
}
