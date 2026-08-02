import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { company } from '@/data/company'
import { ROUTES } from '@/lib/constants'
import { developmentCollaboration } from '@/assets/images'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="relative overflow-hidden bg-navy-900 text-white"
      aria-labelledby="home-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full bg-gradient-to-r from-black/40 via-navy-900/45 to-transparent lg:w-1/2"
        aria-hidden="true"
      />

      <Container className="page-hero relative z-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <motion.p
            className="text-overline uppercase tracking-[0.1em] text-brand-200"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {company.positioningLabel}
          </motion.p>

          <motion.h1
            id="home-hero-heading"
            className="mt-4 max-w-xl text-balance text-display text-white"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.04 }}
          >
            Complete IT &amp; Digital Solutions Under One Roof
          </motion.h1>

          <motion.p
            className="mt-5 max-w-md text-lead text-slate-300"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {company.subheadline}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            <Button as={Link} to={ROUTES.services} variant="primary">
              Our Services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button as={Link} to={ROUTES.contact} variant="onDark">
              Contact Us
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="min-w-0"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <figure className="aspect-[4/3] w-full max-h-[380px] overflow-hidden rounded-xl shadow-elevated lg:max-h-[400px]">
            <img
              src={developmentCollaboration}
              alt="Development team collaborating around laptops in a modern workplace"
              width={1280}
              height={960}
              className="h-full w-full object-cover"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </motion.div>
      </Container>
    </section>
  )
}
