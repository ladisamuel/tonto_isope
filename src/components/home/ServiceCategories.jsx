import { Link } from 'react-router-dom'
import { ArrowUpRight, Briefcase, } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading'
import { services } from '../../data/content'

export default function ServiceCategories() {
  return (
    <section className="bg-mist sec">
      <div className="wrap">
        <SectionHeading k="Workforce categories">
          We Recruit Across All Workforce Categories
        </SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([t, d]) => (
            <Link
              key={t}
              to="/request-manpower"
              className="card group flex gap-4 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Briefcase className="text-royal" />
              <span className="flex-1">
                <b className="font-head text-navy">{t}</b>
                <span className="block text-xs text-slate-500">{d}</span>
              </span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
        <p className="mt-4 rounded-xl bg-navy p-4 text-sm text-white">
          And many more. We are ready to discuss a suitable solution.
        </p>
      </div>
    </section>
  )
}
