import { faqs } from '../data/content'

export default function FAQs() {
  return (
    <section className="wrap sec max-w-3xl">
      <h1 className="mb-6 text-3xl">Frequently asked questions</h1>
      {faqs.map(([q, a]) => (
        <details key={q} className="card mb-3">
          <summary className="cursor-pointer font-semibold">{q}</summary>
          <p className="mt-3 text-slate-500">{a}</p>
        </details>
      ))}
    </section>
  )
}
