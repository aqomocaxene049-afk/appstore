import { ChevronDown } from "lucide-react"

export default function AppDetails() {
  return (
    <section className="px-4 py-4 border-b border-gray-800">
      <div className="max-w-[600px] mx-auto space-y-3">
        <DetailRow label="Languages" value="English" />
        <DetailRow label="Age Rating" value="17+" hasChevron />
        <DetailRow label="In-App Purchases" value="Yes" hasChevron />
        <DetailRow label="Copyright" value="© 2025 VOX, Inc." />

        <LinkRow icon="compass" label="Developer Website" />
        <LinkRow icon="hand" label="Privacy Policy" />
        <LinkRow icon="document" label="Licence Agreement" />
        <LinkRow icon="warning" label="Report a Problem" />
      </div>
    </section>
  )
}

function DetailRow({ label, value, hasChevron }: { label: string; value: string; hasChevron?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-[15px] text-gray-400">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-[15px] text-white">{value}</span>
        {hasChevron && <ChevronDown className="w-4 h-4 text-gray-500" />}
      </div>
    </div>
  )
}

function LinkRow({ icon, label }: { icon: string; label: string }) {
  const icons = {
    compass: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </>
    ),
    hand: (
      <>
        <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
        <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
        <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      </>
    ),
    document: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="9" y1="15" x2="15" y2="15" />
      </>
    ),
    warning: (
      <>
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>
    ),
  }

  return (
    <button className="flex items-center justify-between w-full py-2 group">
      <span className="text-[15px] text-[#007AFF]">{label}</span>
      <svg className="w-5 h-5 text-[#007AFF]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        {icons[icon as keyof typeof icons]}
      </svg>
    </button>
  )
}
