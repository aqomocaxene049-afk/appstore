import { ChevronDown } from "lucide-react"

export default function AppInformation() {
  return (
    <section className="px-4 py-4 border-b border-gray-800">
      <div className="max-w-[600px] mx-auto">
        <h2 className="text-[22px] font-bold mb-4">Information</h2>

        <div className="space-y-3">
          <InfoRow label="Provider" value="VOX, Inc." />
          <InfoRow label="Size" value="23,1 MB" />
          <InfoRow label="Category" value="Crash Game" />
          <InfoRow label="Compatibility" value="Works on this iPhone" hasChevron />
        </div>
      </div>
    </section>
  )
}

function InfoRow({ label, value, hasChevron }: { label: string; value: string; hasChevron?: boolean }) {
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
