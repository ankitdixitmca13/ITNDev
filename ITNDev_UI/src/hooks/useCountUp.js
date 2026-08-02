import { useEffect, useRef, useState } from 'react'

/**
 * Animate a number from 0 to target when visible.
 * @param {number} end
 * @param {{ duration?: number, startOnView?: boolean, enabled?: boolean }} [options]
 */
export default function useCountUp(end, options = {}) {
  const { duration = 1400, enabled = true } = options
  const [value, setValue] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!enabled || hasStarted) return undefined

    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [enabled, hasStarted])

  useEffect(() => {
    if (!hasStarted) return undefined

    let frame = 0
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(end * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [hasStarted, end, duration])

  return { ref, value }
}
