import { Link } from 'react-router-dom'
import { Reveal } from '../common/AnimatedSection'
import about from '../../assets/about.jpg'
import employer from '../../assets/images/person1.jpg'
import seeker from '../../assets/images/worker1.jpg'

export default function AudiencePaths() {
  return (
    <section className="wrap sec grid gap-5 md:grid-cols-2">
      {[
        [
          employer,
          'Looking for Reliable Workers?',
          'Whether you need one professional or an entire workforce, we help identify, screen and connect you with suitable candidates.',
          '/request-manpower',
          'Request Manpower',
        ],
        [
          seeker,
          'Looking for Employment Opportunities?',
          'Tell us about your skills, experience, qualifications and capabilities so we can consider your profile for relevant opportunities.',
          '/submit-profile',
          'Submit Your Profile',
        ],
      ].map(([img, h, p, to, l], i) => (
        <Reveal
          key={to}
          className={`overflow-hidden rounded-2xl border ${i ? 'bg-navy text-white' : ''}`}
        >
          <img loading="lazy" src={img} alt="" className="h-40 w-full object-cover" />
          <div className="p-6">
            <h3 className={`text-xl ${i ? '!text-white' : ''}`}>{h}</h3>
            <p className="my-4 text-sm opacity-70">{p}</p>
            <Link className={i ? 'gold' : 'blue'} to={to}>
              {l} →
            </Link>
          </div>
        </Reveal>
      ))}
    </section>
  )
}
