import { Coverage } from '@/components/view/Coverage/Coverage'
import { EmergencyCTA } from '@/components/view/EmergencyCTA/EmergencyCTA'
import { Hero } from '@/components/view/Hero/Hero'
import { HowItWorks } from '@/components/view/HowItWorks/HowItWorks'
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
      <WhoWeAre />
      <WhyMekgo />
      <Coverage />
      <Testimonials />
      <EmergencyCTA />
    </div>
  )
}

