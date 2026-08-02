/**
 * Shared Framer Motion variants and transition presets.
 * Respects prefers-reduced-motion via useReducedMotion in components.
 */

export const easings = {
  premium: [0.22, 1, 0.36, 1],
  soft: [0.25, 0.1, 0.25, 1],
}

export const transitions = {
  fade: { duration: 0.5, ease: easings.premium },
  fadeUp: { duration: 0.6, ease: easings.premium },
  slide: { duration: 0.45, ease: easings.premium },
  springSoft: { type: 'spring', stiffness: 280, damping: 28 },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.fade },
}

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitions.fadeUp },
}

export const fadeDown = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: transitions.fade },
}

export const slideInLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: transitions.slide },
}

export const slideInRight = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: transitions.slide },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transitions.fade },
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
}

export const staggerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
}

export const viewportOnce = {
  once: true,
  amount: 0.2,
  margin: '0px 0px -40px 0px',
}
