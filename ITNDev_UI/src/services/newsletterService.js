import { apiClient, unwrap } from './api'

/**
 * Subscribe an email to the newsletter via FastAPI.
 * @param {Record<string, unknown>} payload
 */
export async function subscribeNewsletter(payload) {
  return unwrap(await apiClient.post('/api/v1/newsletter', payload))
}

export default { subscribeNewsletter }
