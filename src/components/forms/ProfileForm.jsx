import { useState } from 'react'

export default function Form({ title, fields }) {
  const [submitted, setSubmitted] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    /* API: send new FormData(e.target) here */ setSubmitted(true)
  }
  return (
    <section className="wrap sec max-w-3xl">
      <h1 className="mb-6 text-3xl">{title}</h1>
      {submitted ? (
        <p role="status" className="card">
          Your details passed the checks. This demo is not connected to a server yet, so
          nothing was sent. Please email tontoslyall@gmail.com.
        </p>
      ) : (
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          {fields.split(',').map((f) => {
            const [l, t = 'text'] = f.split('|'),
              req = l.endsWith('*'),
              p = { name: l.replace('*', ''), required: req, className: 'field' }
            return (
              <label
                key={l}
                className={`text-sm font-medium ${t === 'area' ? 'sm:col-span-2' : ''}`}
              >
                {l}
                {t === 'area' ? (
                  <textarea rows="3" {...p} />
                ) : t.includes('/') ? (
                  <select {...p}>
                    <option value="">Select</option>
                    {t.split('/').map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={t}
                    min={t === 'number' ? 0 : undefined}
                    multiple={t === 'file'}
                    accept={t === 'file' ? '.pdf,.doc,.docx,.jpg,.png' : undefined}
                    {...p}
                  />
                )}
              </label>
            )
          })}
          <button className="blue sm:col-span-2">Submit details</button>
        </form>
      )}
    </section>
  )
}
