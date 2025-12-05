import React from 'react'
import { motion } from 'framer-motion'
import { WeatherData } from '@/types/weather'
import { getWeatherMetaphor } from '@/utils/weatherMood'

interface WeatherDisplayProps {
  weather: WeatherData | null
  loading?: boolean
  error?: string | null
  onChangeLocation?: () => void
}

export const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ 
  weather, 
  loading, 
  error,
  onChangeLocation 
}) => {
  if (loading) {
    return (
      <motion.div 
        className="weather-display loading"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="weather-skeleton">
          <div className="skeleton-line w-32 h-4"></div>
          <div className="skeleton-line w-24 h-3 mt-2"></div>
        </div>
      </motion.div>
    )
  }

  if (error) {
    return (
      <div className="weather-display error">
        <p className="text-red-400 text-sm mb-2">
          Location access denied
        </p>
        {onChangeLocation && (
          <button 
            onClick={onChangeLocation}
            className="change-location-button"
          >
            Choose Location Manually
          </button>
        )}
      </div>
    )
  }

  if (!weather) {
    return null
  }

  const metaphor = getWeatherMetaphor(weather)

  return (
    <motion.div 
      className="weather-display"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="weather-main">
        <div className="weather-temp">
          {weather.temperature}°C
        </div>
        <div className="weather-condition">
          {weather.condition}
        </div>
      </div>
      
      <div className="weather-details">
        <div className="weather-location">
          {weather.city}, {weather.country}
          {onChangeLocation && (
            <button 
              onClick={onChangeLocation}
              className="change-location-icon"
              title="Change location"
            >
              📍
            </button>
          )}
        </div>
        <div className="weather-description">
          {weather.description}
        </div>
      </div>
      
      <div className="weather-metaphor font-oracle">
        "{metaphor}"
      </div>
    </motion.div>
  )
}