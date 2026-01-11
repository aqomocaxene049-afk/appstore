import AppHeader from "@/components/app-header"
import AppHero from "@/components/app-hero"
import AppStats from "@/components/app-stats"
import WhatsNew from "@/components/whats-new"
import PreviewSection from "@/components/preview-section"
import DescriptionSection from "@/components/description-section"
import DeveloperLink from "@/components/developer-link"
import EditorsNotes from "@/components/editors-notes"
import RatingsReviews from "@/components/ratings-reviews"
import AppPrivacy from "@/components/app-privacy"
import AppInformation from "@/components/app-information"
import AppDetails from "@/components/app-details"
import YouMightLike from "@/components/you-might-like"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <main className="pb-20">
        <AppHero />
        <AppStats />
        <WhatsNew />
        <PreviewSection />
        <DescriptionSection />
        <DeveloperLink />
        <EditorsNotes />
        <RatingsReviews />
        <AppPrivacy />
        <AppInformation />
        <AppDetails />
        <YouMightLike />
      </main>
    </div>
  )
}
