import { useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { isValidEmail } from '@/lib/form'
import { subscribeNewsletter } from '@/services/newsletterService'
import { fieldControlClass, fieldErrorClass, fieldHintClass } from '@/components/ui/fieldStyles'
import Button from '@/components/ui/Button'
import { useToast } from '@/components/ui/ToastProvider'

/**
 * @param {{ tone?: 'light'|'dark', className?: string }} props
 */
export default function NewsletterForm({ tone = 'light', className }) {
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle')
  const [loading, setLoading] = useState(false)
  const submittingRef = useRef(false)
  const dark = tone === 'dark'

  const onSubmit = async (event) => {
    event.preventDefault()
    if (loading || submittingRef.current) return

    const value = email.trim()
    if (!value) {
      setError('Enter your email address.')
      setStatus('error')
      toast.error('Unable to subscribe', 'Enter your email address.')
      return
    }
    if (!isValidEmail(value)) {
      setError('Enter a valid email address.')
      setStatus('error')
      toast.error('Unable to subscribe', 'Enter a valid email address.')
      return
    }

    submittingRef.current = true
    setLoading(true)
    setError('')
    setStatus('idle')
    try {
      await subscribeNewsletter({
        email: value,
        source: 'Newsletter',
      })
      setStatus('success')
      setEmail('')
      toast.success('Subscribed', 'Thanks — you are on the list. We only send useful updates.')
    } catch (err) {
      const message = err.message || 'Unable to subscribe right now.'
      setError(message)
      setStatus('error')
      toast.error('Unable to subscribe', message)
    } finally {
      submittingRef.current = false
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn('space-y-4', className)} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Work email
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1 space-y-2">
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={email}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'newsletter-email-error' : 'newsletter-email-hint'}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
              if (status !== 'idle') setStatus('idle')
            }}
            onBlur={() => {
              if (!email.trim()) return
              if (!isValidEmail(email)) {
                setError('Enter a valid email address.')
                setStatus('error')
              }
            }}
            className={cn(fieldControlClass({ error: Boolean(error), dark }), 'h-12 min-h-12 px-4')}
          />
          {error ? (
            <p id="newsletter-email-error" className={fieldErrorClass({ dark })} role="alert">
              {error}
            </p>
          ) : null}
        </div>
        <Button
          type="submit"
          variant="primary"
          loading={loading}
          fullWidth
          className="shrink-0 sm:w-auto"
        >
          {loading ? 'Subscribing…' : 'Subscribe'}
        </Button>
      </div>
      {status === 'success' ? (
        <p
          className={cn('text-caption font-medium', dark ? 'text-teal-300' : 'text-accent-teal')}
          role="status"
        >
          Thanks — you are on the list. We only send useful updates.
        </p>
      ) : !error ? (
        <p id="newsletter-email-hint" className={fieldHintClass({ dark })}>
          Unsubscribe anytime. No spam.
        </p>
      ) : null}
    </form>
  )
}
