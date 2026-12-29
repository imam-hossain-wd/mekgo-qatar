import { Hero } from '@/components/view/Hero/Hero'
import { HowItWorks } from '@/components/view/HowItWorks/HowItWorks'
import { TrustBar } from '@/components/view/TrustBar/TrustBar'


export default function HomePage() {
  return (
    <div>
      <Hero />
      <TrustBar />
      <HowItWorks />
    </div>
  )
}

