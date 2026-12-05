import { useCallback } from 'react'
import { getUser } from '../services/users.js'
import { useRequest } from './useRequest.js'

export function useUser(userId) {
  const fetcher = useCallback((signal) => getUser(userId, { signal }), [userId])
  return useRequest(fetcher, `user:${userId}`)
}
