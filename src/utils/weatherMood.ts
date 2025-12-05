import { WeatherData } from '@/types/weather'

export interface WeatherMood {
  energy: 'low' | 'medium' | 'high'
  comfort: 'indoor' | 'outdoor' | 'flexible'
  activity: 'calm' | 'moderate' | 'active'
}

export const getWeatherMood = (weather: WeatherData): WeatherMood => {
  const { condition, temperature, description } = weather
  
  // Temperature influence
  const isCold = temperature < 5
  const isCool = temperature >= 5 && temperature < 15
  const isMild = temperature >= 15 && temperature < 25
  const isWarm = temperature >= 25
  
  // Weather condition influence
  const isRainy = condition.toLowerCase().includes('rain') || 
                  description.toLowerCase().includes('rain')
  const isStormy = condition.toLowerCase().includes('storm') ||
                   condition.toLowerCase().includes('thunder')
  const isCloudy = condition.toLowerCase().includes('cloud')
  const isSunny = condition.toLowerCase().includes('clear') ||
                  condition.toLowerCase().includes('sun')
  
  // Determine mood based on conditions
  let energy: WeatherMood['energy'] = 'medium'
  let comfort: WeatherMood['comfort'] = 'flexible'
  let activity: WeatherMood['activity'] = 'moderate'
  
  // Energy level
  if (isStormy || (isRainy && isCold)) {
    energy = 'low'
  } else if (isSunny && (isMild || isWarm)) {
    energy = 'high'
  }
  
  // Comfort preference
  if (isRainy || isStormy || isCold) {
    comfort = 'indoor'
  } else if (isSunny && (isMild || isWarm)) {
    comfort = 'outdoor'
  }
  
  // Activity level
  if (isStormy || (isRainy && isCold)) {
    activity = 'calm'
  } else if (isSunny && isWarm) {
    activity = 'active'
  }
  
  return { energy, comfort, activity }
}

export const getWeatherMetaphor = (weather: WeatherData): string => {
  const { condition, temperature, description } = weather
  
  if (condition.toLowerCase().includes('rain')) {
    return 'The sky weeps'
  }
  
  if (condition.toLowerCase().includes('storm')) {
    return 'Thunder speaks'
  }
  
  if (condition.toLowerCase().includes('cloud')) {
    return 'Gray veils the light'
  }
  
  if (condition.toLowerCase().includes('clear') || condition.toLowerCase().includes('sun')) {
    return temperature > 20 ? 'Golden light beckons' : 'Crisp clarity calls'
  }
  
  if (condition.toLowerCase().includes('snow')) {
    return 'White silence falls'
  }
  
  if (condition.toLowerCase().includes('fog') || condition.toLowerCase().includes('mist')) {
    return 'Mystery shrouds the path'
  }
  
  return 'The sky holds secrets'
}