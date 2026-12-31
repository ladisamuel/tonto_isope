import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Globe } from 'lucide-react'
import { Reveal } from '../common/AnimatedSection'
import hero from '../../assets/images/hero_img.jpg'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-mist sec">
      {[...Array(14)].map((_, i) => (
        <motion.i
          aria-hidden
          key={i}
          className={`absolute h-1.5 w-1.5 rounded-full ${i % 3 ? 'bg-royal/30' : 'bg-gold/60'}`}
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 8 + (i % 5), repeat: Infinity }}
        />
      ))}
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[2fr_3fr]">
        <Reveal>
          <p className="mb-4 text-sm font-semibold text-royal">
            Est. 2025 · Nigeria & International Manpower
          </p>
          <h1 className="text-4xl leading-tight md:text-5xl">
            Connecting Businesses with the{' '}
            <span className="text-royal underline decoration-lgold decoration-4 underline-offset-4">
              Right People
            </span>{' '}
            to Power Their Growth.
          </h1>
          <p className="my-6 leading-relaxed text-slate-500">
            Tonto Isope Global Services LTD delivers dependable manpower recruitment and
            workforce supply solutions, connecting businesses with skilled, experienced
            and dedicated professionals across Nigeria and international markets.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="blue" to="/request-manpower">
              Hire Workers <ArrowRight size={16} />
            </Link>
            <Link className="line" to="/submit-profile">
              Join Our Talent Network
            </Link>
          </div>
          <p className="mt-6 flex gap-2 text-sm">
            <ShieldCheck size={18} className="text-gold" />
            Registered Company <b>RC 8278283</b>
          </p>
        </Reveal>
        <Reveal>
          <img
            src={hero}
            alt="Colleagues collaborating in an office"
            className="w-full rounded-2xl border-4 border-white shadow-xl"
          />
          <div className="mt-5 max-w-sm rounded-xl bg-navy p-4 text-sm text-white flex items-start gap-2">
            <div className="p-2  rounded-full bg-[rgb(229,172,24)] text-[rgb(6,43,104)] border border-[rgb(6,43,104)] ">
              <Globe />
            </div>
            <div>
              <b>Workforce Supply, Without Borders</b>
              <p className="text-white/70 flex items-center">
                Tell us where you need people and we will assess your requirement.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
