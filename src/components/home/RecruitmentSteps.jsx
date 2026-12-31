import { Link } from 'react-router-dom'
import { steps } from '../../data/content'
import employer from '../../assets/employer.jpg'

export default function RecruitmentSteps() {
  return (
    <section className="bg-navy sec text-white">
      <div className="wrap">
        <p className="text-sm text-lgold">How it works</p>
        <h2 className="mb-6 text-3xl !text-white">Our Recruitment Process</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s} className="rounded-xl border border-white/10 bg-white/5 p-5">
              <span
                className={`font-head text-2xl ${i === 7 ? 'text-gold' : 'text-white/30'}`}
              >
                0{i + 1}
              </span>
              <p className="my-3 font-semibold">{s}</p>
              <i className="block h-0.5 w-6 bg-gold" />
            </li>
          ))}
        </ol>
        <p className="my-5 text-sm text-white/60">
          The exact process may vary by role, employer and destination.
        </p>
        <Link className="gold" to="/request-manpower">
          Start an Enquiry →
        </Link>
      </div>
    </section>
  )
}
