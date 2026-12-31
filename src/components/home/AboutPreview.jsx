import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Reveal } from '../common/AnimatedSection'
import { SectionHeading } from '../common/SectionHeading'
import { industries } from '../../data/content'
import about from '../../assets/images/section1_meeting.jpg'

export default function AboutPreview() {
  return (
    <section className="wrap sec grid items-center gap-10 md:grid-cols-2">
      <img loading="lazy" src={about} alt="Team meeting" className="rounded-2xl" />
      <Reveal>
        <SectionHeading k="About Tonto Isope">
          Your Trusted Partner in Manpower and Workforce Solutions
        </SectionHeading>
        <p className="text-slate-500">
          We connect capable workers with employers who need them, here in Nigeria and
          across international markets.
        </p>
        <ul className="my-5 grid gap-2 text-sm sm:grid-cols-2">
          {[
            'Skilled & unskilled manpower',
            'Professional recruitment',
            'Workforce sourcing',
            'Screening & verification',
            'Multiple industries',
            'Nigeria & international',
          ].map((t) => (
            <li key={t} className="flex gap-2">
              <Check size={16} className="text-gold" />
              {t}
            </li>
          ))}
        </ul>
        <Link className="line" to="/about">
          More About Us →
        </Link>
      </Reveal>
    </section>
  )
}
