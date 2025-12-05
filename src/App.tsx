import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EightBall } from '@/components/EightBall/EightBall'
import { CardSpread } from '@/components/Cards/CardSpread'
import { VoiceInput } from '@/components/Input/VoiceInput'
import { TextInput } from '@/components/Input/TextInput'
import { WeatherDisplay } from '@/components/Weather/WeatherDisplay'
import { LocationPicker } from '@/components/Location/LocationPicker'
import { useGeolocation } from '@/hooks/useGeolocation'
import { useWeather } from '@/hooks/useWeather'
import { useShake } from '@/hooks/useShake'
import { getOracleResponse } from '@/services/oracle'
import { getWeatherData } from '@/services/weather'
import { AppState, OracleResponse } from '@/types/oracle'
import { WeatherData, GeolocationData } from '@/types/weather'
import '@/components/Location/LocationPicker.css'
import './App.css'

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE)
  const [question, setQuestion] = useState('')
  const [oracleResponse, setOracleResponse] = useState<OracleResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showLocationPicker, setShowLocationPicker] = useState(false)
  const [manualLocation, setManualLocation] = useState<GeolocationData | null>(null)
  const [manualWeather, setManualWeather] = useState<WeatherData | null>(null)

  // Location and weather hooks
  const { location: autoLocation, loading: locationLoading, error: locationError } = useGeolocation()
  const { weather: autoWeather, loading: weatherLoading, error: weatherError } = useWeather(
    autoLocation?.latitude, 
    autoLocation?.longitude
  )

  // Use manual location/weather if set, otherwise use auto
  const location = manualLocation || autoLocation
  const weather = manualWeather || autoWeather

  // Show location picker if geolocation fails
  React.useEffect(() => {
    if (locationError && !manualLocation) {
      setShowLocationPicker(true)
    }
  }, [locationError, manualLocation])

  // Shake detection
  const handleShake = useCallback(async () => {
    if (!question.trim() || !weather || !location) return
    
    setAppState(AppState.SHAKING)
    setError(null)
    
    try {
      // Simulate shake animation duration
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const response = await getOracleResponse({
        question,
        weather,
        location,
        timestamp: new Date().toISOString()
      })
      
      setOracleResponse(response)
      setAppState(AppState.REVEALING)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Oracle unavailable')
      setAppState(AppState.IDLE)
    }
  }, [question, weather, location])

  const { triggerShake } = useShake(handleShake)

  // Input handlers
  const handleQuestionSubmit = (text: string) => {
    setQuestion(text)
    setAppState(AppState.IDLE)
    setOracleResponse(null)
  }

  const handleVoiceInput = (text: string) => {
    setQuestion(text)
    setAppState(AppState.IDLE)
    setOracleResponse(null)
  }

  const handleBallClick = () => {
    if (question.trim() && weather && location) {
      triggerShake()
    }
  }

  const handleReset = () => {
    setQuestion('')
    setOracleResponse(null)
    setAppState(AppState.IDLE)
    setError(null)
  }

  const handleManualLocationSelect = async (lat: number, lon: number, city: string, country: string) => {
    console.log('Location selected:', { lat, lon, city, country })
    try {
      // Fetch weather for the selected location
      console.log('Fetching weather for location...')
      const weatherData = await getWeatherData(lat, lon)
      console.log('Weather data received:', weatherData)
      
      setManualLocation({
        latitude: lat,
        longitude: lon,
        city,
        country
      })
      
      setManualWeather(weatherData)
      setShowLocationPicker(false)
      console.log('Location picker closed, weather set')
    } catch (err) {
      console.error('Error fetching weather:', err)
      setError('Failed to fetch weather for selected location')
    }
  }

  const handleShowLocationPicker = () => {
    setShowLocationPicker(true)
  }

  const isReady = weather && location && question.trim()

  return (
    <div className="app">
      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <motion.h1 
            className="app-title font-oracle"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            EIGHT
          </motion.h1>
          <motion.p 
            className="app-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            The sky knows.
          </motion.p>
        </header>

        {/* Weather Display */}
        {showLocationPicker ? (
          <LocationPicker 
            onLocationSelect={handleManualLocationSelect}
            onCancel={autoLocation ? () => setShowLocationPicker(false) : undefined}
          />
        ) : (
          <WeatherDisplay 
            weather={weather}
            loading={weatherLoading || locationLoading}
            error={weatherError || locationError}
            onChangeLocation={handleShowLocationPicker}
          />
        )}

        {/* Main Content */}
        <main className="app-main">
          <AnimatePresence mode="wait">
            {oracleResponse?.type === 'spread' ? (
              <motion.div
                key="card-spread"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <CardSpread cards={oracleResponse.cards} />
              </motion.div>
            ) : (
              <motion.div
                key="eight-ball"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="ball-container"
              >
                <EightBall
                  state={appState}
                  message={oracleResponse?.cards[0]?.message}
                  actionUrl={oracleResponse?.cards[0]?.actionUrl}
                  onShake={handleBallClick}
                />
                
                {!isReady && (
                  <div className="ready-status">
                    {!weather && <span>Getting weather...</span>}
                    {!location && <span>Getting location...</span>}
                    {!question.trim() && weather && location && (
                      <span>Ask your question below</span>
                    )}
                  </div>
                )}
                
                {isReady && appState === AppState.IDLE && (
                  <motion.div 
                    className="shake-hint"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Shake or tap the ball
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Input Section */}
        <section className="input-section">
          <div className="input-methods">
            <VoiceInput 
              onTranscript={handleVoiceInput}
              disabled={appState === AppState.SHAKING}
            />
            <TextInput 
              onSubmit={handleQuestionSubmit}
              disabled={appState === AppState.SHAKING}
            />
          </div>
          
          {question && (
            <motion.div 
              className="current-question"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="question-label">Your question:</span>
              <span className="question-text">"{question}"</span>
              <button 
                onClick={handleReset}
                className="reset-button"
              >
                ✕
              </button>
            </motion.div>
          )}
        </section>

        {/* Error Display */}
        {error && (
          <motion.div 
            className="error-banner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default App