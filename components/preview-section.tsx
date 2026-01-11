import Image from "next/image"

export default function PreviewSection() {
  return (
    <section className="py-4 border-gray-800">
      <div className="max-w-[600px] mx-auto">

        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 px-4">
            <div className="flex-shrink-0 w-[200px] h-[433px] rounded-2xl overflow-hidden bg-gray-900 relative">
              <Image
                src="/images/1.jpg"
                alt="Preview 1"
                width={200}
                height={433}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-shrink-0 w-[200px] h-[433px] rounded-2xl overflow-hidden bg-gray-900 relative">
              <Image
                src="/images/2.jpg"
                alt="Preview 2"
                width={200}
                height={433}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
