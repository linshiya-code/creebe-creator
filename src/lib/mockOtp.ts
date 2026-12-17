/**
 * MOCK WhatsApp OTP service (frontend only).
 *
 * No message is sent anywhere. For development and demos, the only
 * accepted code is MOCK_OTP below. Replace this module with real API
 * calls when the backend exists.
 */
export const MOCK_OTP = '123456'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Pretends to send an OTP. Resolves after a short delay; sends nothing. */
export async function mockSendOtp(_fullPhone: string): Promise<void> {
  await wait(900)
}

/** Checks the entered code against MOCK_OTP. */
export async function mockVerifyOtp(code: string): Promise<boolean> {
  await wait(600)
  return code === MOCK_OTP
}
