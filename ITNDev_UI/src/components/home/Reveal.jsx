import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { fadeUp, viewportOnce } from '@/lib/motion'

/**
 * Lightweight scroll reveal wrapper used across home sections.
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {number} [props.delay]
 * @param {keyof typeof motion | React.ElementType} [props.as]
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}) {
  const reduceMotion = useReducedMotion()
  const Component =
    typeof as === 'string' ? motion[as] || motion.div : as

  if (reduceMotion) {
    const StaticTag = typeof as === 'string' ? as : 'div'
    return <StaticTag className={className}>{children}</StaticTag>
  }

  return (
    <Component
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: fadeUp.hidden,
        visible: {
          ...fadeUp.visible,
          transition: { ...fadeUp.visible.transition, delay },
        },
      }}
    >
      {children}
    </Component>
  )
}
