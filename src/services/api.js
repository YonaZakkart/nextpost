import axios from 'axios'

const DEFAULT_API_URL = 'https://jsonplaceholder.typicode.com'

export const API_URL = import.meta.env.VITE_API_URL ?? DEFAULT_API_URL

export const api = axios.create({
  baseURL: API_URL,
  timeout: 12000,
  headers: { Accept: 'application/json' },
})

export class ApiError extends Error {
  constructor(message, { status = 0, cause } = {}) {
    super(message, { cause })
    this.name = 'ApiError'
    this.status = status
  }
}

export function toApiError(error) {
  if (error instanceof ApiError) return error
  if (axios.isCancel(error)) return error

  const status = error.response?.status ?? 0

  if (error.code === 'ECONNABORTED') {
    return new ApiError('The request timed out.', { status, cause: error })
  }
  if (!error.response) {
    return new ApiError('Network error. Check your connection.', { status, cause: error })
  }
  return new ApiError(`Request failed with status ${status}.`, { status, cause: error })
}
