/**
 * Client-side field validation helpers.
 * API transport lives in @/services/api — not here.
 */

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim())
}

export function isValidPhone(value) {
  const digits = String(value || '').replace(/\D/g, '')
  return digits.length >= 10
}
