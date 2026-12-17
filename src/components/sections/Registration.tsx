import { useState, type FormEvent } from 'react'
import { ArrowRight, AtSign, Lock, LoaderCircle, Mail, MapPin, Phone, UserRound } from 'lucide-react'
import { siteConfig } from '../../config/site'
import { countryCodes } from '../../data/content'
import type { Registration as RegistrationRecord } from '../../lib/types'
import {
  digitsOnly,
  emptyForm,
  normalizeInstagram,
  validateField,
  validateForm,
  validatePhone,
  type FieldName,
  type FormErrors,
  type FormValues,
} from '../../lib/validation'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Field, InputIcon, inputClasses } from '../ui/Field'
import { InstagramIcon } from '../ui/InstagramIcon'
import { Reveal } from '../ui/Reveal'
import { Eyebrow } from '../ui/SectionHeading'
import { OtpVerification, SendOtpButton, type OtpStatus } from './OtpVerification'

const FIELD_ORDER: FieldName[] = ['fullName', 'city', 'phone', 'otp', 'email', 'instagram']

interface Props {
  existing: RegistrationRecord[]
  onRegistered: (registration: RegistrationRecord) => void
}

export function Registration({ existing, onRegistered }: Props) {
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [otpStatus, setOtpStatus] = useState<OtpStatus>('idle')
  const [submitting, setSubmitting] = useState(false)

  const fullPhone = `${values.countryCode} ${digitsOnly(values.phone)}`
  const verified = otpStatus === 'verified'

  const setError = (name: FieldName, message?: string) =>
    setErrors((prev) => {
      const next = { ...prev }
      if (message) next[name] = message
      else delete next[name]
      return next
    })

  const update = (name: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setError(name, undefined)
    // Changing the number after an OTP was sent or verified means it must be verified again.
    if ((name === 'phone' || name === 'countryCode') && otpStatus !== 'idle') {
      setOtpStatus('idle')
      setError('otp', undefined)
    }
  }

  const blur = (name: keyof FormValues) => {
    const value = values[name]
    // Don't nag about empty fields until the user submits.
    if (!value.trim() && name !== 'countryCode') return
    setError(name, validateField(name, values))
  }

  const checkPhone = () => {
    const message = validatePhone(values.countryCode, values.phone)
    setError('phone', message)
    if (message) document.getElementById('phone')?.focus()
    return !message
  }

  const focusFirstError = (errs: FormErrors) => {
    const first = FIELD_ORDER.find((f) => errs[f])
    if (!first) return
    const id = first === 'otp' && otpStatus === 'idle' ? 'phone' : first
    const el = document.getElementById(id)
    el?.focus()
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validateForm(values)
    if (!verified) {
      errs.otp = otpStatus === 'idle' ? 'Please verify your WhatsApp number.' : 'Please enter and verify the OTP.'
    }

    const phoneDigits = digitsOnly(values.phone)
    const email = values.email.trim().toLowerCase()
    if (!errs.phone && existing.some((r) => r.whatsapp === `${values.countryCode}${phoneDigits}`)) {
      errs.phone = 'This WhatsApp number is already on the early access list.'
    }
    if (!errs.email && existing.some((r) => r.email === email)) {
      errs.email = 'This email is already on the early access list.'
    }

    setErrors(errs)
    if (Object.keys(errs).length) {
      focusFirstError(errs)
      return
    }

    setSubmitting(true)
    // Simulated network delay. No data leaves the browser.
    await new Promise((r) => setTimeout(r, 900))
    const instagram = normalizeInstagram(values.instagram)
    onRegistered({
      id: crypto.randomUUID(),
      fullName: values.fullName.trim().replace(/\s+/g, ' '),
      city: values.city.trim(),
      whatsapp: `${values.countryCode}${phoneDigits}`,
      email,
      instagram: instagram || undefined,
      whatsappVerified: true,
      createdAt: new Date().toISOString(),
    })
    setSubmitting(false)
  }

  const describedBy = (name: FieldName) => (errors[name] ? `${name}-error` : undefined)

  return (
    <section id="join" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="absolute left-1/2 top-0 -z-10 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan/60 to-transparent" aria-hidden="true" />
      <div className="absolute -left-32 top-1/4 -z-10 size-[28rem] rounded-full bg-cyan/15 blur-[130px]" aria-hidden="true" />
      <div className="absolute -right-32 bottom-0 -z-10 size-[28rem] rounded-full bg-orange/15 blur-[130px]" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Pitch */}
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Early access</Eyebrow>
          <h2 className="mt-4 font-display text-[3.25rem] leading-[0.92] text-white sm:text-7xl xl:text-8xl">
            Your creator
            <br />
            journey <span className="text-cyan">starts</span>
            <br />
            <span className="relative inline-block">
              here.
              <span className="absolute -bottom-1 left-0 h-2 w-full -skew-x-12 bg-orange sm:h-3" aria-hidden="true" />
            </span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Be among the first creators to join our platform. Register your interest and get notified when we launch.
          </p>
          <ul className="mt-8 space-y-3">
            {['Takes about a minute', 'Verify your WhatsApp number', 'Get notified at launch'].map((item, i) => (
              <li key={item} className="flex items-center gap-3 font-semibold text-white">
                <span className="grid size-7 place-items-center rounded-full border border-white/15 text-xs text-cyan">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Form */}
        <Reveal delay={120}>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="relative rounded-[2rem] border border-line bg-surface p-6 shadow-2xl shadow-black/50 sm:p-9"
            aria-labelledby="join-form-title"
          >
            <span className="absolute -top-4 right-6 rotate-3 rounded-full bg-lime px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-bg">
              Free to join
            </span>
            <h3 id="join-form-title" className="font-display text-3xl text-white">
              Creator registration
            </h3>
            <p className="mt-1 text-sm text-muted">
              Fields marked <span className="text-cyan">*</span> are required.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Field id="fullName" label="Full Name" required error={errors.fullName}>
                <div className="relative">
                  <InputIcon>
                    <UserRound />
                  </InputIcon>
                  <input
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.fullName}
                    onChange={(e) => update('fullName', e.target.value)}
                    onBlur={() => blur('fullName')}
                    aria-invalid={!!errors.fullName}
                    aria-describedby={describedBy('fullName')}
                    aria-required="true"
                    className={inputClasses(!!errors.fullName)}
                  />
                </div>
              </Field>

              <Field id="city" label="City / Location" required error={errors.city}>
                <div className="relative">
                  <InputIcon>
                    <MapPin />
                  </InputIcon>
                  <input
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="e.g. Kochi"
                    value={values.city}
                    onChange={(e) => update('city', e.target.value)}
                    onBlur={() => blur('city')}
                    aria-invalid={!!errors.city}
                    aria-describedby={describedBy('city')}
                    aria-required="true"
                    className={inputClasses(!!errors.city)}
                  />
                </div>
              </Field>

              <Field
                id="phone"
                label="WhatsApp Number"
                required
                error={errors.phone}
                hint="We'll verify this number with a one-time code."
                className="sm:col-span-2"
              >
                <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2.5 sm:flex">
                  <label htmlFor="countryCode" className="sr-only">
                    Country code
                  </label>
                  <select
                    id="countryCode"
                    name="countryCode"
                    value={values.countryCode}
                    onChange={(e) => update('countryCode', e.target.value)}
                    disabled={verified}
                    className={cn(inputClasses(false, false), 'w-[6.75rem] shrink-0 cursor-pointer pr-2 font-medium')}
                  >
                    {countryCodes.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <div className="relative min-w-0 flex-1">
                    <InputIcon>
                      <Phone />
                    </InputIcon>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="98765 43210"
                      value={values.phone}
                      onChange={(e) => update('phone', e.target.value.replace(/[^\d\s-]/g, '').slice(0, 18))}
                      onBlur={() => blur('phone')}
                      readOnly={verified}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
                      aria-required="true"
                      className={inputClasses(!!errors.phone)}
                    />
                  </div>
                  <SendOtpButton
                    status={otpStatus}
                    onStatusChange={setOtpStatus}
                    validatePhone={checkPhone}
                    fullPhone={fullPhone}
                    onError={(m) => setError('otp', m)}
                    className="col-span-2 w-full sm:w-auto"
                  />
                </div>
                {verified && (
                  <button
                    type="button"
                    onClick={() => {
                      setOtpStatus('idle')
                      document.getElementById('phone')?.focus()
                    }}
                    className="mt-2 text-sm font-semibold text-cyan underline-offset-4 hover:underline"
                  >
                    Change number
                  </button>
                )}
              </Field>

              <div className="sm:col-span-2" id="otp-region" aria-live="polite">
                <OtpVerification
                  status={otpStatus}
                  onStatusChange={setOtpStatus}
                  fullPhone={fullPhone}
                  error={errors.otp}
                  onError={(m) => setError('otp', m)}
                />
                {otpStatus === 'idle' && errors.otp && (
                  <p id="otp-error" className="text-sm text-orange animate-fade-in" role="alert">
                    {errors.otp}
                  </p>
                )}
              </div>

              <Field id="email" label="Email Address" required error={errors.email}>
                <div className="relative">
                  <InputIcon>
                    <Mail />
                  </InputIcon>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => update('email', e.target.value)}
                    onBlur={() => blur('email')}
                    aria-invalid={!!errors.email}
                    aria-describedby={describedBy('email')}
                    aria-required="true"
                    className={inputClasses(!!errors.email)}
                  />
                </div>
              </Field>

              <Field id="instagram" label="Instagram Username" error={errors.instagram}>
                <div className="relative">
                  <InputIcon>
                    {values.instagram ? <AtSign /> : <InstagramIcon />}
                  </InputIcon>
                  <input
                    id="instagram"
                    name="instagram"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="yourhandle"
                    value={values.instagram}
                    onChange={(e) => update('instagram', e.target.value.replace(/\s/g, ''))}
                    onBlur={() => blur('instagram')}
                    aria-invalid={!!errors.instagram}
                    aria-describedby={describedBy('instagram')}
                    className={inputClasses(!!errors.instagram)}
                  />
                </div>
              </Field>
            </div>

            <div className="mt-8">
              <Button type="submit" size="lg" className="group w-full" disabled={!verified || submitting}>
                {submitting ? (
                  <>
                    <LoaderCircle className="size-5 animate-spin" />
                    Joining
                  </>
                ) : (
                  <>
                    Join the Early Access List
                    <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
              <p className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-center text-sm text-muted">
                {verified ? (
                  <>
                    <Lock className="size-3.5" />
                    By joining, you agree to our{' '}
                    <a href={siteConfig.termsUrl} className="font-semibold text-white underline-offset-2 hover:underline">
                      Terms
                    </a>
                  </>
                ) : (
                  'Verify your WhatsApp number to continue.'
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
