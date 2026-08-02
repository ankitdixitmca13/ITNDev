import { useEffect } from 'react'

/**
 * Lock body scroll while a modal/menu is open.
 * @param {boolean} locked
 */
export default function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previous
    }
  }, [locked])
}
