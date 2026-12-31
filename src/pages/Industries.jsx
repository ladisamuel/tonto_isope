import IndustryList from '../components/home/IndustryList'
import CTASection from '../components/home/CTASection'
import PageHero from '../components/common/PageHero'

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Where We Work" title="We Serve" description="From construction and healthcare to hospitality and logistics, we source people for a wide range of sectors." />
      <IndustryList />
      <CTASection />
    </>
  )
}
