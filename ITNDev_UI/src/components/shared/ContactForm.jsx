import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { pillars } from '@/data/pillars'
import { ROUTES } from '@/lib/constants'
import { isValidEmail } from '@/lib/form'
import { submitContact } from '@/services/contactService'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import FormAlert from '@/components/ui/FormAlert'
import { useToast } from '@/components/ui/ToastProvider'

const initialState = {
  name: '',
  email: '',
  phone: '',
  companyName: '',
  service: '',
  message: '',
}

export default function ContactForm() {
  const toast = useToast()
  const [values, setValues] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef(null)
  const submittingRef = useRef(false)

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (status === 'error') setStatus('idle')
    if (submitError) setSubmitError('')
  }

  const onChange = (event) => setField(event.target.name, event.target.value)

  const validateField = (name, raw = values[name]) => {
    const value = String(raw || '')
    switch (name) {
      case 'name':
        return value.trim() ? undefined : 'Please enter your name.'
      case 'email':
        if (!value.trim()) return 'Please enter your work email.'
        if (!isValidEmail(value)) return 'Enter a valid email address.'
        return undefined
      case 'message':
        return value.trim() ? undefined : 'Tell us briefly what you want to discuss.'
      default:
        return undefined
    }
  }

  const onBlur = (event) => {
    const { name, value } = event.target
    if (!['name', 'email', 'message'].includes(name)) return
    const message = validateField(name, value)
    if (message) setErrors((prev) => ({ ...prev, [name]: message }))
  }

  const validate = () => {
    const next = {}
    ;['name', 'email', 'message'].forEach((name) => {
      const message = validateField(name)
      if (message) next[name] = message
    })
    return next
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (loading || submittingRef.current) return

    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      setStatus('error')
      toast.error('Please fix the highlighted fields', Object.values(nextErrors)[0])
      const firstKey = Object.keys(nextErrors)[0]
      formRef.current?.querySelector(`[name="${firstKey}"]`)?.focus?.()
      return
    }

    submittingRef.current = true
    setLoading(true)
    setStatus('idle')
    setSubmitError('')
    try {
      await submitContact({
        name: values.name,
        email: values.email,
        phone: values.phone || null,
        companyName: values.companyName || null,
        service: values.service || null,
        message: values.message,
      })
      setStatus('success')
      setValues(initialState)
      setErrors({})
      toast.success('Message received', 'Your inquiry has been saved. Our team will follow up shortly.')
    } catch (error) {
      const message = error.message || 'Something went wrong. Please try again.'
      setSubmitError(message)
      setStatus('error')
      toast.error('Unable to send', message)
    } finally {
      submittingRef.current = false
      setLoading(false)
    }
  }

  if (status === 'success') {
    return (
      <div className="space-y-6">
        <FormAlert tone="success" title="Message received">
          <p>
            Thanks — your inquiry has been saved. Our team will follow up shortly. Prefer a faster
            path?{' '}
            <Link
              to={ROUTES.consultation}
              className="font-semibold text-brand-700 underline-offset-2 hover:underline"
            >
              Book a free consultation
            </Link>
            .
          </p>
        </FormAlert>
        <Button type="button" variant="outline" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-6" noValidate>
      {status === 'error' && !submitError ? (
        <FormAlert tone="error" title="Please fix the highlighted fields">
          Complete the required details so we can prepare a useful conversation.
        </FormAlert>
      ) : null}
      {submitError ? (
        <FormAlert tone="error" title="Unable to send">
          {submitError}
        </FormAlert>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          id="contact-name"
          name="name"
          label="Full name"
          placeholder="Priya Sharma"
          autoComplete="name"
          value={values.name}
          onChange={onChange}
          onBlur={onBlur}
          error={errors.name}
          required
        />
        <Input
          id="contact-email"
          name="email"
          type="email"
          label="Work email"
          placeholder="you@company.com"
          autoComplete="email"
          inputMode="email"
          value={values.email}
          onChange={onChange}
          onBlur={onBlur}
          error={errors.email}
          required
        />
        <Input
          id="contact-phone"
          name="phone"
          type="tel"
          label="Phone"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          onChange={onChange}
        />
        <Input
          id="contact-company"
          name="companyName"
          label="Company"
          placeholder="Acme Industries"
          autoComplete="organization"
          value={values.companyName}
          onChange={onChange}
        />
      </div>

      <Select
        id="contact-service"
        name="service"
        label="Topic to discuss"
        placeholder="Select a topic"
        value={values.service}
        onChange={onChange}
        options={[
          ...pillars.map((pillar) => ({ value: pillar.id, label: pillar.name })),
          { value: 'managed-it', label: 'Managed IT Support & AMC' },
          { value: 'general', label: 'General technology consulting' },
        ]}
      />

      <Textarea
        id="contact-message"
        name="message"
        label="What should we discuss?"
        placeholder="Share goals, current systems, locations, and preferred timing for a discovery call."
        value={values.message}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.message}
        required
        hint="A short brief is enough — we will clarify details on the call."
      />

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:flex-wrap">
        <Button type="submit" size="lg" loading={loading} fullWidth className="sm:w-auto">
          {loading ? 'Sending…' : 'Talk to a Consultant'}
        </Button>
        <Button as={Link} to={ROUTES.consultation} variant="outline" size="lg" fullWidth className="sm:w-auto">
          Book Free Consultation
        </Button>
      </div>
    </form>
  )
}
