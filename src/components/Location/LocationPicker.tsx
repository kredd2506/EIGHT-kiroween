import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LocationSuggestion {
  name: string
  country: string
  lat: number
  lon: number
  state?: string
}

interface LocationPickerProps {
  onLocationSelect: (lat: number, lon: number, city: string, country: string) => void
  onCancel?: () => void
}

export const LocationPicker: React.FC<LocationPickerProps> = ({ 
  onLocationSelect, 
  onCancel 
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const debounceTimer = useRef<number>()

  useEffect(() => {
    if (searchQuery.length < 2) {
      setSuggestions([])
      return
    }

    // Debounce the search
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }

    debounceTimer.current = setTimeout(async () => {
      setIsLoading(true)
      try {
        const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
        console.log('Searching for location:', searchQuery)
        console.log('API Key available:', !!apiKey)
        
        const response = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchQuery)}&limit=5&appid=${apiKey}`
        )
        
        console.log('Response status:', response.status)
        
        if (response.ok) {
          const data = await response.json()
          console.log('Found locations:', data.length)
          setSuggestions(data)
        } else {
          console.error('API error:', response.status, await response.text())
        }
      } catch (error) {
        console.error('Location search error:', error)
      } finally {
        setIsLoading(false)
      }
    }, 300)

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
    }
  }, [searchQuery])

  const handleSelect = (suggestion: LocationSuggestion) => {
    onLocationSelect(
      suggestion.lat,
      suggestion.lon,
      suggestion.name,
      suggestion.country
    )
    setSearchQuery('')
    setSuggestions([])
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (suggestions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => 
        prev < suggestions.length - 1 ? prev + 1 : prev
      )
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => prev > 0 ? prev - 1 : -1)
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault()
      handleSelect(suggestions[selectedIndex])
    } else if (e.key === 'Escape') {
      setSuggestions([])
      setSelectedIndex(-1)
    }
  }

  return (
    <motion.div 
      className="location-picker"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="location-picker-header">
        <h3 className="location-picker-title">Choose Your Location</h3>
        <p className="location-picker-subtitle">
          Search for your city to get weather-powered guidance
        </p>
      </div>

      <div className="location-search-container">
        <div className="search-input-wrapper">
          <svg 
            className="search-icon"
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none"
          >
            <path 
              d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round"
            />
          </svg>
          
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search city (e.g., New York, London, Tokyo)"
            className="location-search-input"
            autoFocus
          />
          
          {isLoading && (
            <div className="search-loading">
              <div className="spinner"></div>
            </div>
          )}
        </div>

        <AnimatePresence>
          {suggestions.length > 0 && (
            <motion.div
              className="suggestions-dropdown"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {suggestions.map((suggestion, index) => (
                <motion.div
                  key={`${suggestion.lat}-${suggestion.lon}`}
                  className={`suggestion-item ${index === selectedIndex ? 'selected' : ''}`}
                  onClick={() => handleSelect(suggestion)}
                  whileHover={{ backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="suggestion-main">
                    <span className="suggestion-name">{suggestion.name}</span>
                    {suggestion.state && (
                      <span className="suggestion-state">, {suggestion.state}</span>
                    )}
                  </div>
                  <div className="suggestion-country">
                    {suggestion.country}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {searchQuery.length >= 2 && suggestions.length === 0 && !isLoading && (
          <div className="no-results">
            No locations found. Try a different search.
          </div>
        )}
      </div>

      {onCancel && (
        <button onClick={onCancel} className="cancel-button">
          Cancel
        </button>
      )}

      <div className="popular-cities">
        <p className="popular-cities-label">Popular cities:</p>
        <div className="popular-cities-grid">
          {[
            { name: 'New York', country: 'US', lat: 40.7128, lon: -74.0060 },
            { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
            { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
            { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 },
            { name: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093 },
            { name: 'Dubai', country: 'AE', lat: 25.2048, lon: 55.2708 }
          ].map((city) => (
            <button
              key={city.name}
              className="popular-city-button"
              onClick={() => handleSelect(city as LocationSuggestion)}
            >
              {city.name}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}