export interface FormValues {
  fullName: string
  city: string
  countryCode: string
  phone: string
  email: string
  instagram: string
}

export type FieldName = keyof FormValues | 'otp'
export type FormErrors = Partial<Record<FieldName, string>>

export const emptyForm: FormValues = {
  fullName: '',
  city: '',
  countryCode: '+91',
  phone: '',
  email: '',
  instagram: '',
}

export const digitsOnly = (value: string) => value.replace(/\D/g, '')

export function validateFullName(value: string): string | undefined {
  const v = value.trim()
  if (!v) return 'Please enter your full name.'
  if (v.length < 2) return 'Name looks too short.'
  if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(v)) return 'Use letters only (spaces, . \' - allowed).'
  return undefined
}

export function validateCity(value: string): string | undefined {
  const v = value.trim()
  if (!v) return 'Please enter your city or location.'
  if (v.length < 2) return 'Location looks too short.'
  return undefined
}

export function validatePhone(countryCode: string, value: string): string | undefined {
  const digits = digitsOnly(value)
  if (!digits) return 'Please enter your WhatsApp number.'
  if (countryCode === '+91') {
    if (!/^[6-9]\d{9}$/.test(digits)) return 'Enter a valid 10-digit mobile number.'
  } else if (!/^\d{6,14}$/.test(digits)) {
    return 'Enter a valid phone number.'
  }
  return undefined
}

export function validateEmail(value: string): string | undefined {
  const v = value.trim()
  if (!v) return 'Please enter your email address.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email address.'
  return undefined
}

export const normalizeInstagram = (value: string) => value.trim().replace(/^@+/, '')

export function validateInstagram(value: string): string | undefined {
  const v = normalizeInstagram(value)
  if (!v) return undefined
  if (!/^[A-Za-z0-9._]{1,30}$/.test(v)) {
    return 'Usernames can use letters, numbers, periods and underscores.'
  }
  return undefined
}

export function validateField(name: keyof FormValues, values: FormValues): string | undefined {
  switch (name) {
    case 'fullName':
      return validateFullName(values.fullName)
    case 'city':
      return validateCity(values.city)
    case 'phone':
    case 'countryCode':
      return validatePhone(values.countryCode, values.phone)
    case 'email':
      return validateEmail(values.email)
    case 'instagram':
      return validateInstagram(values.instagram)
  }
}

export function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {
    fullName: validateFullName(values.fullName),
    city: validateCity(values.city),
    phone: validatePhone(values.countryCode, values.phone),
    email: validateEmail(values.email),
    instagram: validateInstagram(values.instagram),
  }
  for (const key of Object.keys(errors) as FieldName[]) {
    if (!errors[key]) delete errors[key]
  }
  return errors
}
