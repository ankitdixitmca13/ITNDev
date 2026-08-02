import { apiClient, unwrap } from './api'

/**
 * Submit a consultation / proposal request to FastAPI.
 * @param {Record<string, unknown>} payload
 */
export async function submitConsultation(payload) {
  return unwrap(await apiClient.post('/api/v1/consultation', payload))
}

export default { submitConsultation }
