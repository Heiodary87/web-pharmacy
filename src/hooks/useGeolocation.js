import { useState, useEffect } from 'react'
import { getCurrentLocation, watchLocation, clearLocationWatch } from '../services/locationService'

export const useGeolocation = (watch = false) => {
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let watchId = null

    const getLocation = async () => {
      try {
        setLoading(true)
        setError(null)
        const position = await getCurrentLocation()
        setLocation(position)
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }

    if (watch) {
      // Continuously watch location
      watchId = watchLocation(
        (position) => {
          setLocation(position)
          setError(null)
          setLoading(false)
        },
        (err) => {
          setError(err.message)
          setLoading(false)
        }
      )
    } else {
      // Get location once
      getLocation()
    }

    // Cleanup
    return () => {
      if (watchId !== null) {
        clearLocationWatch(watchId)
      }
    }
  }, [watch])

  const refreshLocation = async () => {
    try {
      setLoading(true)
      setError(null)
      const position = await getCurrentLocation()
      setLocation(position)
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return { location, loading, error, refreshLocation }
}