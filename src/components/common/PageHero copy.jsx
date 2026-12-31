import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

/**
 * Compact hero for inner pages (place in src/components/common).
 *
 * <PageHero eyebrow="Who we are" title="About Us" description="..." />
 */
export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden bg-navy py-12 text-white md:py-16">
      {/* Decorative shapes */}
      <motion.div
        aria-hidden="true"
        className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-royal/50"
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-20 right-1/4 h-40 w-40 rounded-full border border-gold/30"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="wrap relative"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.1 }}
      >
        <motion.nav variants={fadeUp} aria-label="Breadcrumb">
          <ol className="mb-5 flex items-center gap-1.5 text-xs text-white/60">
            <li>
              <Link to="/" className="transition hover:text-lgold">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="text-lgold">
              {title}
            </li>
          </ol>
        </motion.nav>

        {eyebrow && (
          <motion.p
            variants={fadeUp}
            className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-gold"
          >
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            {eyebrow}
          </motion.p>
        )}

        <motion.h1 variants={fadeUp} className="text-3xl !text-white md:text-5xl">
          {title}
        </motion.h1>

        {description && (
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base"
          >
            {description}
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}