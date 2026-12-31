import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

// [left %, top %, duration in seconds]
const particles = [
  [8, 24, 9], [18, 78, 12], [34, 14, 11], [47, 70, 10],
  [58, 26, 13], [72, 84, 9], [86, 18, 12], [94, 62, 10],
]

const gridStyle = {
  backgroundImage:
    'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)',
  backgroundSize: '44px 44px',
  maskImage: 'radial-gradient(ellipse at 70% 40%, black, transparent 75%)',
  WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, black, transparent 75%)',
}

/** <PageHero eyebrow="Who we are" title="About Us" description="..." /> */
export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy via-navy to-royal text-white">
      {/* Background layers */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0" style={gridStyle} />
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-royal/60 blur-3xl" />
        <div className="absolute -bottom-32 right-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        {particles.map(([left, top, duration], i) => (
          <motion.span
            key={left}
            className={`absolute h-1 w-1 rounded-full ${i % 2 ? 'bg-lgold/70' : 'bg-white/50'}`}
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={{ y: [0, -16, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Globe and orbit, echoing the logo */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        fill="none"
        className="absolute -right-10 top-1/2 -z-10 hidden h-[22rem] w-[22rem] -translate-y-1/2 md:block lg:right-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <g stroke="white" strokeOpacity="0.14">
          <circle cx="160" cy="160" r="112" />
          <ellipse cx="160" cy="160" rx="56" ry="112" />
          <ellipse cx="160" cy="160" rx="112" ry="44" />
          <path d="M48 160h224M160 48v224" />
        </g>
        <motion.ellipse
          cx="160"
          cy="160"
          rx="155"
          ry="52"
          transform="rotate(-22 160 160)"
          className="stroke-gold"
          strokeWidth="2.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </motion.svg>

      <motion.div
        className="wrap py-14 md:py-20"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.12 }}
      >
        <motion.nav variants={fadeUp} aria-label="Breadcrumb">
          <ol className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs backdrop-blur">
            <li>
              <Link to="/" className="text-white/70 transition hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} className="text-white/40" />
            </li>
            <li aria-current="page" className="font-medium text-lgold">
              {title}
            </li>
          </ol>
        </motion.nav>

        {eyebrow && (
          <motion.p
            variants={fadeUp}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold"
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          variants={fadeUp}
          className="max-w-2xl text-4xl leading-tight tracking-tight !text-white md:text-5xl"
        >
          {title}
        </motion.h1>

        <motion.span
          aria-hidden="true"
          variants={fadeUp}
          className="mt-4 block h-1 w-20 rounded-full bg-gradient-to-r from-gold to-lgold"
        />

        {description && (
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl leading-relaxed text-white/75"
          >
            {description}
          </motion.p>
        )}
      </motion.div>

      <div aria-hidden="true" className="h-1 bg-gradient-to-r from-gold via-lgold to-transparent" />
    </section>
  )
}