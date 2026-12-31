import { Reveal } from '../common/AnimatedSection'
import { SectionHeading } from '../common/SectionHeading'
import { why } from '../../data/content'
import team from '../../assets/workers_eng.jpg'
// import team from '../../assets/images/workers_eng.jpg'

export default function WhyChooseUs() {
  return (
    <section className="wrap sec grid gap-8 lg:grid-cols-3">
      <div>
        <SectionHeading k="Why choose us">
          Why Partner with Tonto Isope Global Services?
        </SectionHeading>
        <p className="mb-5 text-sm text-slate-500">
          A registered Nigerian manpower company built on professionalism and integrity.
        </p>
        <img
          loading="lazy"
          src={team}
          alt="Workers in safety helmets"
          className="w-full rounded-xl"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
        {why.map(([t, d]) => (
          <Reveal key={t} className="card">
            <h3>{t}</h3>
            <p className="text-sm text-slate-500">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
