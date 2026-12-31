import { Link } from 'react-router-dom'
import { SectionHeading } from '../common/SectionHeading'
import { industries } from '../../data/content'

export default function IndustryList() {
  return (
    <section className="bg-mist sec">
      <div className="wrap">
        <SectionHeading k="Industries we serve">Industries</SectionHeading>
        <div className="flex flex-wrap gap-3">
          {industries.map((i) => (
            <span key={i} className="rounded-full border bg-white px-4 py-2 text-sm">
              {i}
            </span>
          ))}
          <Link
            to="/request-manpower"
            className="rounded-full bg-gold px-4 py-2 text-sm font-semibold"
          >
            + Your industry
          </Link>
        </div>
      </div>
    </section>
  )
}
