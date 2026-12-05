import { useCallback, useEffect, useState } from 'react'
import { toApiError } from '../services/api.js'

const initialState = { requestKey: null, status: 'loading', data: null, error: null }

export function useRequest(fetcher, requestKey) {
  const [state, setState] = useState(initialState)
  const [attempt, setAttempt] = useState(0)
  const currentKey = `${requestKey}:${attempt}`

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    fetcher(controller.signal)
      .then((data) => {
        if (!active) return
        setState({ requestKey: currentKey, status: 'success', data, error: null })
      })
      .catch((error) => {
        if (!active || controller.signal.aborted) return
        setState({
          requestKey: currentKey,
          status: 'error',
          data: null,
          error: toApiError(error),
        })
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [fetcher, currentKey])

  const retry = useCallback(() => {
    setAttempt((value) => value + 1)
  }, [])

  const mutate = useCallback((updater) => {
    setState((current) => {
      if (current.status !== 'success') return current
      return {
        ...current,
        data: typeof updater === 'function' ? updater(current.data) : updater,
      }
    })
  }, [])

  const isCurrent = state.requestKey === currentKey
  const status = isCurrent ? state.status : 'loading'

  return {
    status,
    data: isCurrent ? state.data : null,
    error: isCurrent ? state.error : null,
    isLoading: status === 'loading',
    isError: status === 'error',
    isSuccess: status === 'success',
    retry,
    mutate,
  }
}
