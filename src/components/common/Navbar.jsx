import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import Logo from './Logo'
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b bg-white">
      <div className="bg-navy py-1.5 text-xs text-white">
        <div className="wrap flex flex-wrap justify-between gap-2">
          <span>Registered Nigerian Company | RC 8278283</span>
          <span className="flex flex-wrap gap-4">
            <a href="mailto:tontoslyall@gmail.com">tontoslyall@gmail.com</a>
            <a href="tel:+2348060519242">+234 806 051 9242</a>
            <a className="text-gold" href="https://wa.me/2348054732308">
              WhatsApp
            </a>
          </span>
        </div>
      </div>
      <div className="wrap flex items-center justify-between py-2">
        <Logo />
        <button
          className="xl:hidden"
          aria-label="Menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
        <nav
          onClick={() => setIsOpen(false)}
          className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-4 border-b bg-white p-5 text-sm font-medium xl:static xl:flex xl:flex-row xl:items-center xl:border-0 xl:p-0`}
        >
          {navLinks.map(([to, l]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => (isActive ? 'text-royal' : '')}
            >
              {l}
            </NavLink>
          ))}
          <Link className="line" to="/submit-profile">
            Submit Your Profile
          </Link>
          <Link className="gold" to="/request-manpower">
            Hire Workers →
          </Link>
        </nav>
      </div>
    </header>
  )
}
