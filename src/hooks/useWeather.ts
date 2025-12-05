import { useState, useEffect } from 'react'
import { WeatherData } from '@/types/weather'
import { getWeatherData } from '@/services/weather'

export const useWeather = (latitude?: number, longitude?: number) => {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!latitude || !longitude) return

    const fetchWeather = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const data = await getWeatherData(latitude, longitude)
        setWeather(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch weather')
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [latitude, longitude])

  return { weather, loading, error }
}