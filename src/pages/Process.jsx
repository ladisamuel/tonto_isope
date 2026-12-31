import RecruitmentSteps from '../components/home/RecruitmentSteps'
import CTASection from '../components/home/CTASection'
import PageHero from '../components/common/PageHero'

export default function Process() {
  return (
    <>
      <PageHero eyebrow="How It Works" title="Recruitment Process" description="A clear route from your first enquiry to placement and follow-up support." />
      <RecruitmentSteps />
      <CTASection />
    </>
  )
}
