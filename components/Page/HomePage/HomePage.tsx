import { Coverage } from '@/components/view/Coverage/Coverage'
import { EmergencyCTA } from '@/components/view/EmergencyCTA/EmergencyCTA'
import { FeaturedServices } from '@/components/view/FeaturedServices/FeaturedServices'
import { Hero } from '@/components/view/Hero/Hero'
import { HowItWorks } from '@/components/view/HowItWorks/HowItWorks'
import { RecentWorksSection } from '@/components/view/RecentWorksSection/RecentWorksSection'
import { Testimonials } from '@/components/view/Testimonials/Testimonials'
import { TrustBar } from '@/components/view/TrustBar/TrustBar'
import { WhoWeAre } from '@/components/view/WhoWeAre/WhoWeAre'
import { WhyMekgo } from '@/components/view/WhyMekgo/WhyMekgo'


export default function HomePage() {
  return (
    <div>
      <Hero />
      <TrustBar />
      <HowItWorks />
      <FeaturedServices />
      <WhoWeAre />
      <WhyMekgo />
      <RecentWorksSection />
      <Coverage />
      <Testimonials />
      <EmergencyCTA />
    </div>
  )
}

