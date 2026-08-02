import axios from 'axios'

/**
 * Central Axios client for ITN DevTech API.
 * React talks ONLY to FastAPI — never to PostgreSQL.
 */
const API_URL = String(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

if (!API_URL && import.meta.env.DEV) {
  console.warn('[ITNDev_UI] VITE_API_URL is not set. Form submissions will fail.')
}

const apiClient = axios.create({
  baseURL: API_URL || undefined,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 30000,
})

/**
 * Prefer backend `message`, then field-level validation details.
 * @param {unknown} data
 * @param {string} fallback
 */
export function extractApiErrorMessage(data, fallback = 'Unable to reach the server. Please try again.') {
  if (!data || typeof data !== 'object') return fallback

  const body = /** @type {Record<string, unknown>} */ (data)
  if (typeof body.message === 'string' && body.message.trim()) {
    const errors = body.errors
    if (Array.isArray(errors) && errors.length > 0) {
      const details = errors
        .map((item) => {
          if (!item || typeof item !== 'object') return ''
          const err = /** @type {Record<string, unknown>} */ (item)
          if (typeof err.detail === 'string' && err.detail.trim()) return err.detail.trim()
          if (typeof err.msg === 'string' && err.msg.trim()) {
            const loc = Array.isArray(err.loc)
              ? err.loc.filter((part) => part !== 'body' && typeof part === 'string').join('.')
              : ''
            return loc ? `${loc}: ${err.msg}` : err.msg
          }
          return ''
        })
        .filter(Boolean)

      if (details.length && body.message.includes('Validation failed')) {
        return details.join(' ')
      }
    }
    return body.message
  }

  return fallback
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = extractApiErrorMessage(
      error.response?.data,
      error.message || 'Unable to reach the server. Please try again.',
    )
    const wrapped = new Error(message)
    wrapped.status = error.response?.status
    wrapped.data = error.response?.data?.data
    wrapped.errors = error.response?.data?.errors
    wrapped.requestId = error.response?.data?.requestId
    wrapped.cause = error
    return Promise.reject(wrapped)
  },
)

/**
 * @param {import('axios').AxiosResponse} response
 */
export function unwrap(response) {
  const body = response.data
  if (!body?.success) {
    const err = new Error(extractApiErrorMessage(body, 'Request failed.'))
    err.status = response.status
    err.data = body?.data
    err.errors = body?.errors
    err.requestId = body?.requestId
    throw err
  }
  return body
}

/** Health check against ITNDev_API */
export async function getHealth() {
  return unwrap(await apiClient.get('/api/v1/health'))
}

export { apiClient, API_URL }
export default apiClient
