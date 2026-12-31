import { Link } from 'react-router-dom'
import { navLinks } from '../../data/navigation'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-navy py-12 text-sm text-white/70">
      <div className="wrap grid gap-8 md:grid-cols-4">
        <div>
          <div className="bg-white p-2 mb-2 rounded-lg">
            {/* <Logo /> */}

          </div>
          <p className="mt-2">
            Professional manpower recruitment and workforce supply in Nigeria and
            international markets.
          </p>
        </div>
        <div className="grid content-start gap-2">
          <b className="text-white">Quick links</b>
          {navLinks.map(([to, l]) => (
            <Link key={to} to={to} className="hover:text-white">
              {l}
            </Link>
          ))}
        </div>
        <div className="grid content-start gap-2">
          <b className="text-white">Get started</b>
          <Link to="/request-manpower"  className="hover:text-white">Request Manpower</Link>
          <Link to="/submit-profile" className="hover:text-white">Submit Your Profile</Link>
        </div>
        <address className="not-italic">
          <b className="text-white">Contact</b>
          <p>
            tontoslyall@gmail.com
            <br />
            +234 806 051 9242
            <br />
            WhatsApp: +234 805 473 2308
            <br />
            Suite 22, Iyaniwura Shopping Complex, Idi-Osan Muslim Area, Ibadan, Oyo State,
            Nigeria.
          </p>
        </address>
      </div>
      <p className="wrap mt-8">
        © 2025–2026 Tonto Isope Global Services LTD. CAC RC 8278283
      </p>
    </footer>
  )
}
