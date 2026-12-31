import Hero from '../components/home/Hero'
import AboutPreview from '../components/home/AboutPreview'
import AudiencePaths from '../components/home/AudiencePaths'
import ServiceCategories from '../components/home/ServiceCategories'
import IndustryList from '../components/home/IndustryList'
import WhyChooseUs from '../components/home/WhyChooseUs'
import RecruitmentSteps from '../components/home/RecruitmentSteps'
import CTASection from '../components/home/CTASection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <AudiencePaths />
      <ServiceCategories />
      <IndustryList />
      <WhyChooseUs />
      <RecruitmentSteps />
      <CTASection />
    </>
  )
}
