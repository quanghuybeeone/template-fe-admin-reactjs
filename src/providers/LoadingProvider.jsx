import { useState, useCallback } from 'react'
import { LoadingContext } from '../contexts/LoadingContext'

export const LoadingProvider = ({ children }) => {
  const [loadingCount, setLoadingCount] = useState(0)

  const startLoading = useCallback(() => {
    setLoadingCount((count) => count + 1)
  }, [])

  const stopLoading = useCallback(() => {
    setLoadingCount((count) => Math.max(count - 1, 0))
  }, [])

  const isLoading = loadingCount > 0

  return (
    <LoadingContext.Provider value={{ isLoading, startLoading, stopLoading }}>
      {children}
    </LoadingContext.Provider>
  )
}
