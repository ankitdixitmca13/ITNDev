import { cn } from '@/lib/cn'

/**
 * @param {object} props
 * @param {'default'|'narrow'|'wide'} [props.size]
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
export default function Container({ size = 'default', className, children, ...props }) {
  const sizes = {
    default: 'max-w-content',
    narrow: 'max-w-narrow',
    wide: 'max-w-[90rem]',
  }

  return (
    <div
      className={cn('mx-auto w-full px-gutter', sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  )
}
