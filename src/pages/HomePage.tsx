import { CtaSection } from './home/CtaSection'
import { HeroSection } from './home/HeroSection'
import { PathSection } from './home/PathSection'
import { TryItSection } from './home/TryItSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TryItSection />
      <PathSection />
      <CtaSection />
    </>
  )
}
