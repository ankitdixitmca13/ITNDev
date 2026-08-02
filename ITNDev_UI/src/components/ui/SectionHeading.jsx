import { cn } from '@/lib/cn'

/**
 * @param {object} props
 * @param {string} [props.eyebrow]
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {'left'|'center'} [props.align]
 * @param {'light'|'dark'} [props.tone]
 * @param {string} [props.className]
 * @param {React.ReactNode} [props.action]
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
  action,
  as: TitleTag = 'h2',
}) {
  return (
    <div
      className={cn(
        'stack-heading',
        align === 'center' && 'mx-auto max-w-3xl items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'text-overline uppercase',
            tone === 'dark' ? 'text-brand-200' : 'text-brand-600',
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <TitleTag
        className={cn(
          'text-heading-2 text-balance',
          tone === 'dark' ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </TitleTag>
      {description ? (
        <p
          className={cn(
            'max-w-prose text-lead',
            tone === 'dark' ? 'text-slate-300' : 'text-ink-muted',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
      {action ? <div className="cta-row">{action}</div> : null}
    </div>
  )
}
