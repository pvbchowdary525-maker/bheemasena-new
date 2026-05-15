import Hero from '../components/Hero'
import FeastBanner from '../components/FeastBanner'
import StoryBlock from '../components/StoryBlock'
import SignatureTrio from '../components/SignatureTrio'
import CtaBanner from '../components/CtaBanner'

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <FeastBanner />
      <StoryBlock />
      <SignatureTrio />
      <CtaBanner />
    </div>
  )
}
