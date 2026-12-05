import { useCallback } from 'react'
import { getUsers } from '../services/users.js'
import { useRequest } from './useRequest.js'

export function useUsers() {
  const fetcher = useCallback((signal) => getUsers({ signal }), [])
  return useRequest(fetcher, 'users')
}
