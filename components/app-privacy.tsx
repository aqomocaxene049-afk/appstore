import { ChevronRight } from "lucide-react"

export default function AppPrivacy() {
  return (
    <section className="px-4 py-4 border-b border-gray-800">
      <div className="max-w-[600px] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[22px] font-bold">App Privacy</h2>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </div>

        <p className="text-[13px] text-gray-400 leading-relaxed mb-4">
          The developer, <span className="text-white">VOX, Inc.</span>, indicated that the app&apos;s privacy
          practices may include handling of data as described below. For more information, see the{" "}
          <button className="text-[#007AFF]">developer&apos;s privacy policy</button>.
        </p>

        {/* <div className="bg-gray-900 rounded-2xl p-5 mb-4">
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center mb-3">
              <svg
                className="w-6 h-6 text-[#007AFF]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>
            <h3 className="text-[17px] font-semibold mb-2">Data Used to Track You</h3>
            <p className="text-[13px] text-gray-400">
              The following data may be used to track you across apps and websites owned by other companies:
            </p>
          </div>

          <div className="flex items-center gap-2 justify-center py-2 px-4 bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <rect x="4" y="4" width="6" height="6" rx="1" />
              <rect x="4" y="14" width="6" height="6" rx="1" />
              <rect x="14" y="4" width="6" height="6" rx="1" />
            </svg>
            <span className="text-[15px]">Identifiers</span>
          </div>
        </div> */}

        {/* <div className="bg-gray-900 rounded-2xl p-5">
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-12 h-12 rounded-full bg-[#007AFF]/20 flex items-center justify-center mb-3">
              <svg
                className="w-7 h-7 text-[#007AFF]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="8" r="5" />
                <path d="M20 21a8 8 0 1 0-16 0" />
              </svg>
            </div>
            <h3 className="text-[17px] font-semibold mb-2">Data Linked to You</h3>
            <p className="text-[13px] text-gray-400 mb-4">
              The following data may be collected and linked to your identity:
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DataItem icon="bag" label="Purchases" />
            <DataItem icon="info" label="Contact Info" />
            <DataItem icon="image" label="User Content" />
            <DataItem icon="search" label="Search History" />
            <DataItem icon="id" label="Identifiers" />
            <DataItem icon="chart" label="Usage Data" />
            <DataItem icon="gear" label="Diagnostics" />
          </div>
        </div> */}

        <p className="text-[13px] text-gray-400 leading-relaxed mt-4">
          Privacy practices may vary based, for example, on the features you use or your age.{" "}
          <button className="text-[#007AFF]">Learn More</button>
        </p>
      </div>
    </section>
  )
}

function DataItem({ icon, label }: { icon: string; label: string }) {
  const icons = {
    bag: (
      <path d="M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a1 1 0 0 0-1-1zm-10-2h4v2h-4V5z" />
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </>
    ),
    id: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
      </>
    ),
    chart: (
      <>
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m6.36 6.36l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m6.36-6.36l4.24-4.24" />
      </>
    ),
  }

  return (
    <div className="flex items-center gap-2 py-2.5 px-3 bg-gray-800 rounded-lg">
      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        {icons[icon as keyof typeof icons]}
      </svg>
      <span className="text-[13px]">{label}</span>
    </div>
  )
}
