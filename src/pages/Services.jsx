import ServiceCategories from '../components/home/ServiceCategories'
import CTASection from '../components/home/CTASection'
import PageHero from '../components/common/PageHero'

export default function Services() {
  return (
    <>
      <PageHero eyebrow="What We Do" title="Our Services" description="Recruitment and workforce supply for skilled, unskilled and professional roles, shaped around your requirements." />
      <ServiceCategories />
      <CTASection />
    </>
  )
}
