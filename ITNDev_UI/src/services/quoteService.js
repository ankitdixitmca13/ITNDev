import { apiClient, unwrap } from './api'

/**
 * Submit a quote request to FastAPI.
 * @param {Record<string, unknown>} payload
 */
export async function submitQuote(payload) {
  return unwrap(await apiClient.post('/api/v1/quote', payload))
}

export default { submitQuote }
