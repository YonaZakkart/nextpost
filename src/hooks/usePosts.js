import { useCallback } from 'react'
import { getPosts } from '../services/posts.js'
import { useRequest } from './useRequest.js'

export function usePosts() {
  const fetcher = useCallback((signal) => getPosts({ signal }), [])
  return useRequest(fetcher, 'posts')
}

export function useUserPosts(userId) {
  const fetcher = useCallback(
    (signal) => getPosts({ userId, signal }),
    [userId],
  )
  return useRequest(fetcher, `posts:user:${userId}`)
}
