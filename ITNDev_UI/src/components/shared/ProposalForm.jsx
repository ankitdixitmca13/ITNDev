import { useMemo, useRef, useState } from 'react'
import {
  proposalBusinessTypes,
  proposalBudgetRanges,
  proposalContactMethods,
  proposalEmployeeRanges,
  proposalServices,
} from '@/data/engagement'
import { isValidEmail, isValidPhone } from '@/lib/form'
import { submitConsultation } from '@/services/consultationService'
import { submitQuote } from '@/services/quoteService'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import FormAlert from '@/components/ui/FormAlert'
import { useToast } from '@/components/ui/ToastProvider'

const initialState = {
  name: '',
  companyName: '',
  email: '',
  phone: '',
  businessType: '',
  employees: '',
  service: '',
  projectDetails: '',
  budget: '',
  contactMethod: '',
  meetingDate: '',
  message: '',
}

const requiredFields = ['name', 'companyName', 'email', 'phone', 'service', 'projectDetails']

/**
 * Premium Request Proposal form for /consultation.
 */
export default function ProposalForm() {
  const toast = useToast()
  const [values, setValues] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef(null)
  const submittingRef = useRef(false)

  const intent = useMemo(() => {
    if (typeof window === 'undefined') return ''
    return new URLSearchParams(window.location.search).get('intent') || ''
  }, [])

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (status === 'error') setStatus('idle')
    if (submitError) setSubmitError('')
  }

  const onChange = (event) => {
    setField(event.target.name, event.target.value)
  }

  const validateField = (name, raw = values[name]) => {
    const value = String(raw || '')
    switch (name) {
      case 'name':
        return value.trim() ? undefined : 'Please enter your name.'
      case 'companyName':
        return value.trim() ? undefined : 'Please enter your company name.'
      case 'email':
        if (!value.trim()) return 'Please enter your work email.'
        if (!isValidEmail(value)) return 'Enter a valid work email.'
        return undefined
      case 'phone':
        if (!value.trim()) return 'Please enter a phone number.'
        if (!isValidPhone(value)) return 'Enter a valid phone number (10+ digits).'
        return undefined
      case 'service':
        return value ? undefined : 'Select the service you need.'
      case 'projectDetails':
        return value.trim()
          ? undefined
          : 'Share brief project details so we can prepare discovery.'
      default:
        return undefined
    }
  }

  const onBlur = (event) => {
    const { name, value } = event.target
    if (!requiredFields.includes(name)) return
    const message = validateField(name, value)
    if (message) setErrors((prev) => ({ ...prev, [name]: message }))
  }

  const validate = () => {
    const next = {}
    requiredFields.forEach((name) => {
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
      toast.error('Please complete the required fields', Object.values(nextErrors)[0])
      const firstKey = Object.keys(nextErrors)[0]
      const el = formRef.current?.querySelector(`[name="${firstKey}"]`)
      el?.focus?.()
      return
    }

    submittingRef.current = true
    setLoading(true)
    setStatus('idle')
    setSubmitError('')
    try {
      const isQuote = String(intent || '').toLowerCase() === 'quote'
      const payload = {
        name: values.name,
        companyName: values.companyName || null,
        email: values.email,
        phone: values.phone,
        businessType: values.businessType || null,
        employees: values.employees || null,
        service: values.service,
        projectDetails: values.projectDetails,
        budget: values.budget || null,
        contactMethod: values.contactMethod || null,
        meetingDate: values.meetingDate || null,
        message: values.message || null,
        intent: intent || (isQuote ? 'quote' : 'proposal'),
      }
      if (isQuote) {
        await submitQuote(payload)
      } else {
        await submitConsultation(payload)
      }
      setStatus('success')
      setValues(initialState)
      setErrors({})
      toast.success(
        'Request submitted',
        'Your request has been saved. We typically follow up within one business day.',
      )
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
        <FormAlert tone="success" title="Request submitted">
          <p>
            Thank you. Your request has been saved. We typically follow up within one business day
            to schedule discovery.
          </p>
        </FormAlert>
        <Button type="button" variant="outline" onClick={() => setStatus('idle')}>
          Submit another request
        </Button>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-6" noValidate>
      {intent ? (
        <p className="rounded-md border border-brand-100 bg-brand-50 px-4 py-4 text-caption text-brand-800">
          Request type: <span className="font-semibold capitalize">{intent.replace(/-/g, ' ')}</span>
        </p>
      ) : null}

      {status === 'error' && !submitError ? (
        <FormAlert tone="error" title="Please complete the required fields">
          Highlighted fields need attention before we can prepare a useful consultation.
        </FormAlert>
      ) : null}
      {submitError ? (
        <FormAlert tone="error" title="Unable to send">
          {submitError}
        </FormAlert>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          id="proposal-name"
          name="name"
          label="Full name"
          placeholder="Rahul Mehta"
          autoComplete="name"
          value={values.name}
          onChange={onChange}
          onBlur={onBlur}
          error={errors.name}
          required
        />
        <Input
          id="proposal-company"
          name="companyName"
          label="Company name"
          placeholder="Northline Manufacturing"
          autoComplete="organization"
          value={values.companyName}
          onChange={onChange}
          onBlur={onBlur}
          error={errors.companyName}
          required
        />
        <Input
          id="proposal-email"
          name="email"
          type="email"
          label="Work email"
          placeholder="rahul@company.com"
          autoComplete="email"
          inputMode="email"
          value={values.email}
          onChange={onChange}
          onBlur={onBlur}
          error={errors.email}
          required
        />
        <Input
          id="proposal-phone"
          name="phone"
          type="tel"
          label="Phone"
          placeholder="+91 91402 43966"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          onChange={onChange}
          onBlur={onBlur}
          error={errors.phone}
          required
        />
        <Select
          id="proposal-business-type"
          name="businessType"
          label="Business type"
          placeholder="Select business type"
          value={values.businessType}
          onChange={onChange}
          options={proposalBusinessTypes.map((item) => ({ value: item, label: item }))}
        />
        <Select
          id="proposal-employees"
          name="employees"
          label="Number of employees"
          placeholder="Select range"
          value={values.employees}
          onChange={onChange}
          options={proposalEmployeeRanges.map((item) => ({ value: item, label: item }))}
        />
      </div>

      <Select
        id="proposal-service"
        name="service"
        label="Service required"
        placeholder="Select a service"
        value={values.service}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.service}
        required
        options={proposalServices.map((item) => ({ value: item, label: item }))}
      />

      <Textarea
        id="proposal-details"
        name="projectDetails"
        label="Project details"
        placeholder="Describe current systems, goals, locations, constraints, and any deadlines."
        value={values.projectDetails}
        onChange={onChange}
        onBlur={onBlur}
        error={errors.projectDetails}
        required
        hint="This helps us prepare discovery — not a final scope."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Select
          id="proposal-budget"
          name="budget"
          label="Budget range"
          value={values.budget}
          onChange={onChange}
          options={proposalBudgetRanges.map((item) => ({ value: item, label: item }))}
          placeholder="Optional — select if known"
        />
        <Select
          id="proposal-contact-method"
          name="contactMethod"
          label="Preferred contact method"
          placeholder="Select preference"
          value={values.contactMethod}
          onChange={onChange}
          options={proposalContactMethods.map((item) => ({ value: item, label: item }))}
        />
        <Input
          id="proposal-meeting-date"
          name="meetingDate"
          type="date"
          label="Preferred meeting date"
          value={values.meetingDate}
          onChange={onChange}
          hint="Optional — we will confirm availability."
        />
      </div>

      <Textarea
        id="proposal-message"
        name="message"
        label="Additional message"
        placeholder="Anything else our consultants should know before discovery."
        value={values.message}
        onChange={onChange}
        rows={4}
      />

      <div className="pt-2">
        <Button type="submit" size="lg" loading={loading} fullWidth className="sm:w-auto">
          {loading ? 'Submitting…' : 'Submit Proposal Request'}
        </Button>
      </div>
    </form>
  )
}
