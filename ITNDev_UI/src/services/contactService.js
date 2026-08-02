import { apiClient, unwrap } from './api'

/**
 * Submit a contact inquiry to FastAPI.
 * @param {Record<string, unknown>} payload
 */
export async function submitContact(payload) {
  return unwrap(await apiClient.post('/api/v1/contact', payload))
}

export default { submitContact }
