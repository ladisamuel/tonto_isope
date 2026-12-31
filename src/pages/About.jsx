import AboutPreview from '../components/home/AboutPreview'
import WhyChooseUs from '../components/home/WhyChooseUs'
import CTASection from '../components/home/CTASection'
import PageHero from '../components/common/PageHero'

export default function About() {
  return (
    <>
      <PageHero eyebrow="Who we are" title="About Us" description="Tonto Isope Global Services LTD delivers dependable manpower recruitment and workforce supply solutions, connecting businesses with skilled, experienced and dedicated professionals across Nigeria and international markets." />
      <AboutPreview />
      <WhyChooseUs />
      <CTASection />
    </>
  )
}
