import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section className="wrap sec">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-royal p-8 text-white">
        <h2 className="text-3xl !text-white">
          Let’s Build Your <span className="text-lgold">Workforce Together.</span>
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link className="gold" to="/request-manpower">
            Hire Workers
          </Link>
          <Link className="line" to="/submit-profile">
            Submit Your Profile
          </Link>
        </div>
      </div>
    </section>
  )
}
