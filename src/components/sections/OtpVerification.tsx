import { useEffect, useRef, useState } from 'react'
import { BadgeCheck, Info, KeyRound, LoaderCircle } from 'lucide-react'
import { MOCK_OTP, mockSendOtp, mockVerifyOtp } from '../../lib/mockOtp'
import { digitsOnly } from '../../lib/validation'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { InputIcon, inputClasses } from '../ui/Field'

export type OtpStatus = 'idle' | 'sending' | 'sent' | 'verified'

const RESEND_SECONDS = 30

interface Props {
  status: OtpStatus
  onStatusChange: (status: OtpStatus) => void
  /** Validates the phone number; returns false (and shows its error) if invalid. */
  validatePhone: () => boolean
  fullPhone: string
  error?: string
  onError: (message?: string) => void
  className?: string
}

/**
 * The "Send OTP" button sits next to the phone input (rendered by the parent
 * via SendOtpButton). This component renders the code entry and verified state.
 */
export function OtpVerification({ status, onStatusChange, fullPhone, error, onError }: Omit<Props, 'validatePhone'>) {
  const [code, setCode] = useState('')
  const [verifying, setVerifying] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (status === 'sent') {
      setCode('')
      inputRef.current?.focus()
    }
  }, [status])

  if (status === 'idle' || status === 'sending') return null

  if (status === 'verified') {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-lime/40 bg-lime/10 px-4 py-3 animate-fade-in" role="status">
        <BadgeCheck className="size-5 shrink-0 text-lime animate-pop" />
        <p className="text-sm font-semibold text-lime">
          WhatsApp number verified <span className="font-medium text-white/70">({fullPhone})</span>
        </p>
      </div>
    )
  }

  const verify = async () => {
    if (code.length !== 6) {
      onError('Enter the 6-digit code.')
      return
    }
    onError(undefined)
    setVerifying(true)
    const ok = await mockVerifyOtp(code)
    setVerifying(false)
    if (ok) {
      onStatusChange('verified')
    } else {
      onError('That code is incorrect. Please try again.')
      requestAnimationFrame(() => inputRef.current?.select())
    }
  }

  return (
    <div className="space-y-3 animate-fade-in">
      <div className="flex gap-3 rounded-xl border border-dashed border-orange/60 bg-orange/10 px-4 py-3 text-sm text-white/85" role="status">
        <Info className="mt-0.5 size-4 shrink-0 text-orange" />
        <p>
          <span className="mr-1.5 rounded bg-orange px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-bg">
            Demo / testing
          </span>
          No WhatsApp message was sent to {fullPhone}. Use the test code{' '}
          <code className="rounded bg-bg px-1.5 py-0.5 font-mono font-semibold text-orange">{MOCK_OTP}</code> to verify.
        </p>
      </div>

      <div>
        <label htmlFor="otp" className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-white/80">
          WhatsApp OTP <span className="text-cyan" aria-hidden="true">*</span>
        </label>
        <div className="flex gap-2.5">
          <div className="relative flex-1">
            <InputIcon>
              <KeyRound />
            </InputIcon>
            <input
              ref={inputRef}
              id="otp"
              name="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="6-digit code"
              maxLength={6}
              value={code}
              disabled={verifying}
              aria-invalid={!!error}
              aria-describedby={error ? 'otp-error' : undefined}
              onChange={(e) => {
                setCode(digitsOnly(e.target.value).slice(0, 6))
                if (error) onError(undefined)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  void verify()
                }
              }}
              className={cn(inputClasses(!!error), 'font-mono tracking-[0.35em] placeholder:font-sans placeholder:tracking-normal')}
            />
          </div>
          <Button variant="secondary" className="h-13 shrink-0 rounded-xl px-5" onClick={verify} disabled={verifying}>
            {verifying ? <LoaderCircle className="size-4 animate-spin" /> : null}
            {verifying ? 'Verifying' : 'Verify'}
          </Button>
        </div>
        {error && (
          <p id="otp-error" className="mt-2 text-sm text-orange animate-fade-in" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}

/** Button placed beside the phone field. Handles sending and the resend cooldown. */
export function SendOtpButton({ status, onStatusChange, validatePhone, fullPhone, onError, className }: Omit<Props, 'error'>) {
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (cooldown <= 0) return
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  const send = async () => {
    if (!validatePhone()) return
    onError(undefined)
    onStatusChange('sending')
    await mockSendOtp(fullPhone)
    onStatusChange('sent')
    setCooldown(RESEND_SECONDS)
  }

  if (status === 'verified') return null

  const sending = status === 'sending'
  const hasSent = status === 'sent'
  const label = sending ? 'Sending' : hasSent ? (cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP') : 'Send OTP'

  return (
    <Button
      variant={hasSent ? 'secondary' : 'primary'}
      className={cn('h-13 shrink-0 rounded-xl px-5', className)}
      onClick={send}
      disabled={sending || (hasSent && cooldown > 0)}
    >
      {sending && <LoaderCircle className="size-4 animate-spin" />}
      {label}
    </Button>
  )
}
