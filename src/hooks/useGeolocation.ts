import { useState, useEffect } from 'react'
import { GeolocationData } from '@/types/weather'

export const useGeolocation = () => {
  const [location, setLocation] = useState<GeolocationData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser')
      return
    }

    setLoading(true)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          
          // Reverse geocoding to get city name
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`
          )
          
          if (!response.ok) throw new Error('Failed to get location name')
          
          const [locationData] = await response.json()
          
          setLocation({
            latitude,
            longitude,
            city: locationData?.name || 'Unknown',
            country: locationData?.country || 'Unknown'
          })
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to get location')
        } finally {
          setLoading(false)
        }
      },
      (err) => {
        setError(`Geolocation error: ${err.message}`)
        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    )
  }, [])

  return { location, loading, error }
}