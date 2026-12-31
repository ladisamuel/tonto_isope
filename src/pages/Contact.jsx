export default function Contact() {
  return (
    <section className="wrap sec">
      <h1 className="mb-6 text-3xl">Contact us</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <a className="card" href="mailto:tontoslyall@gmail.com">
          Email: tontoslyall@gmail.com
        </a>
        <a className="card" href="tel:+2348060519242">
          Call: +234 806 051 9242
        </a>
        <a className="card" href="https://wa.me/2348054732308">
          WhatsApp: +234 805 473 2308
        </a>
      </div>
      <p className="card mt-4">
        Suite 22, Iyaniwura Shopping Complex, Idi-Osan Muslim Area, Ibadan, Oyo State,
        Nigeria.
      </p>
    </section>
  )
}
