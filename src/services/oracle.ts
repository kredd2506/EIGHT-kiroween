import { OracleRequest, OracleResponse } from '@/types/oracle'
import { CardType } from '@/types/cards'
import { getDeterministicOracleResponse } from '@/utils/deterministicOracle'
import { generateOracleMessage } from '@/services/recommendations'

const PROXY_URL = 'http://localhost:3001/api/search'
const OPENAI_URL = 'http://localhost:3001/api/openai'

// Call Brave Search via proxy server
const searchBrave = async (query: string): Promise<any[]> => {
  try {
    const response = await fetch(PROXY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ query, count: 5 })
    })
    
    if (!response.ok) {
      console.error('Proxy error:', response.status)
      return []
    }
    
    const data = await response.json()
    return data.results || []
  } catch (error) {
    console.error('Search error:', error)
    return []
  }
}

// Call OpenAI API for dynamic message generation
const generateAIMessage = async (
  question: string,
  weather: any,
  location: any,
  recommendation: string,
  category: string
): Promise<string | null> => {
  try {
    const response = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        question,
        weather,
        location,
        recommendation,
        category
      })
    })
    
    if (!response.ok) {
      console.error('OpenAI proxy error:', response.status)
      return null
    }
    
    const data = await response.json()
    return data.message || null
  } catch (error) {
    console.error('OpenAI error:', error)
    return null
  }
}

// Generate search query based on context with more variety
const generateSearchQuery = (
  category: 'food' | 'music' | 'movie' | 'drink' | 'place' | 'wear' | 'activity' | 'stay',
  weather: any,
  location: any,
  hour: number
): string => {
  const temp = weather.temperature
  const condition = weather.condition.toLowerCase()
  const city = location.city
  const date = new Date()
  const dayOfWeek = date.getDay()
  
  // Add randomness based on time to vary results
  const seed = Math.floor(date.getTime() / (1000 * 60 * 30)) // Changes every 30 minutes
  
  switch (category) {
    case 'food':
      const foodTypes = []
      if (temp < 10) foodTypes.push('ramen', 'pho', 'hot pot', 'soup', 'stew', 'curry')
      else if (temp < 20) foodTypes.push('pasta', 'pizza', 'burger', 'sandwich', 'tacos', 'sushi')
      else foodTypes.push('salad', 'poke', 'smoothie bowl', 'sushi', 'mediterranean', 'vietnamese')
      
      if (condition.includes('rain')) foodTypes.push('comfort food', 'mac and cheese', 'grilled cheese')
      
      const mealTime = hour >= 6 && hour < 11 ? 'breakfast' : 
                      hour >= 11 && hour < 15 ? 'lunch' :
                      hour >= 17 && hour < 22 ? 'dinner' : 'late night'
      
      const foodType = foodTypes[seed % foodTypes.length]
      return `best ${foodType} restaurants ${mealTime} in ${city}`
      
    case 'music':
      const musicGenres = []
      if (condition.includes('rain')) musicGenres.push('rainy day jazz', 'lofi hip hop', 'ambient rain', 'acoustic')
      else if (condition.includes('storm')) musicGenres.push('epic orchestral', 'progressive rock', 'metal', 'dramatic classical')
      else if (temp > 25) musicGenres.push('summer hits', 'tropical house', 'reggae', 'indie pop')
      else if (temp < 10) musicGenres.push('cozy folk', 'winter classical', 'indie acoustic', 'soft rock')
      else musicGenres.push('chill electronic', 'downtempo', 'neo soul', 'alternative')
      
      const genre = musicGenres[seed % musicGenres.length]
      return `best ${genre} music playlist 2024`
      
    case 'movie':
      const movieTypes = []
      if (condition.includes('rain')) movieTypes.push('cozy mystery', 'noir thriller', 'romantic drama', 'indie film')
      else if (condition.includes('storm')) movieTypes.push('action thriller', 'disaster movie', 'intense drama', 'sci-fi epic')
      else if (temp > 25) movieTypes.push('summer comedy', 'adventure film', 'feel-good movie', 'romantic comedy')
      else if (temp < 10) movieTypes.push('winter drama', 'heartwarming film', 'fantasy adventure', 'period piece')
      else movieTypes.push('award winning', 'critically acclaimed', 'hidden gem', 'cult classic')
      
      const movieType = movieTypes[seed % movieTypes.length]
      return `best ${movieType} movies to watch`
      
    case 'drink':
      const drinkTypes = []
      if (temp < 10) drinkTypes.push('hot chocolate', 'latte', 'cappuccino', 'chai tea', 'matcha latte')
      else if (temp < 20) drinkTypes.push('espresso', 'americano', 'flat white', 'cortado')
      else drinkTypes.push('iced coffee', 'cold brew', 'iced latte', 'nitro cold brew', 'iced matcha')
      
      const drinkType = drinkTypes[seed % drinkTypes.length]
      return `best ${drinkType} coffee shops in ${city}`
      
    case 'place':
      const placeTypes = []
      if (condition.includes('rain') || condition.includes('storm')) {
        placeTypes.push('museums', 'art galleries', 'indoor markets', 'libraries', 'aquariums', 'shopping malls', 'arcades')
      } else if (temp > 25) {
        placeTypes.push('parks', 'beaches', 'outdoor markets', 'botanical gardens', 'hiking trails', 'lakes', 'rooftop bars')
      } else if (temp < 10) {
        placeTypes.push('cozy cafes', 'bookstores', 'spas', 'theaters', 'wine bars', 'jazz clubs')
      } else {
        placeTypes.push('historic sites', 'neighborhoods to explore', 'food markets', 'scenic viewpoints', 'street art', 'local shops')
      }
      
      // Weekend vs weekday
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        placeTypes.push('weekend activities', 'brunch spots', 'farmers markets')
      }
      
      const placeType = placeTypes[seed % placeTypes.length]
      return `best ${placeType} in ${city}`
      
    case 'wear':
      const wearStyles = []
      if (temp < 5) wearStyles.push('winter layering outfit', 'cold weather fashion', 'cozy winter style', 'thermal clothing')
      else if (temp < 15) wearStyles.push('fall outfit ideas', 'layered look', 'transitional weather style', 'light jacket outfit')
      else if (temp < 25) wearStyles.push('spring outfit', 'casual comfortable style', 'everyday fashion', 'smart casual')
      else wearStyles.push('summer outfit', 'light breathable clothing', 'hot weather fashion', 'summer style')
      
      if (condition.includes('rain')) wearStyles.push('rainy day outfit', 'waterproof fashion', 'rain gear style')
      if (condition.includes('snow')) wearStyles.push('snow outfit', 'winter boots style', 'cold weather layers')
      
      const wearStyle = wearStyles[seed % wearStyles.length]
      return `${wearStyle} 2024 trends`
      
    case 'activity':
      const activityTypes = []
      if (condition.includes('rain') || condition.includes('storm')) {
        activityTypes.push('indoor activities', 'rainy day things to do', 'indoor entertainment', 'creative indoor projects')
      } else if (temp > 25) {
        activityTypes.push('outdoor summer activities', 'things to do outside', 'outdoor adventures', 'summer fun activities')
      } else if (temp < 10) {
        activityTypes.push('winter activities', 'cold weather things to do', 'indoor winter fun', 'cozy activities')
      } else {
        activityTypes.push('fun activities', 'things to do today', 'weekend activities', 'local events')
      }
      
      // Time-based activities
      if (hour >= 6 && hour < 12) activityTypes.push('morning activities', 'early day things to do')
      else if (hour >= 18 && hour < 23) activityTypes.push('evening activities', 'night things to do')
      
      const activityType = activityTypes[seed % activityTypes.length]
      return `${activityType} in ${city}`
      
    case 'stay':
      const stayActivities = []
      if (condition.includes('rain')) stayActivities.push('cozy rainy day at home', 'indoor relaxation', 'rainy day home activities')
      else if (condition.includes('storm')) stayActivities.push('storm day indoor activities', 'safe indoor entertainment', 'cozy storm activities')
      else if (temp < 10) stayActivities.push('cozy winter home activities', 'warm indoor ideas', 'hygge lifestyle')
      else if (temp > 30) stayActivities.push('stay cool at home', 'indoor summer activities', 'air conditioned relaxation')
      else stayActivities.push('relaxing at home', 'cozy home activities', 'self care at home', 'peaceful indoor time')
      
      // Time-based
      if (hour >= 18) stayActivities.push('cozy evening at home', 'night in activities', 'relaxing nighttime routine')
      if (dayOfWeek === 0 || dayOfWeek === 6) stayActivities.push('weekend home relaxation', 'lazy weekend at home')
      
      const stayActivity = stayActivities[seed % stayActivities.length]
      return `${stayActivity} ideas`
      
    default:
      return `best ${category} in ${city}`
  }
}

// Brave-enhanced oracle response
const getBraveEnhancedResponse = async (request: OracleRequest): Promise<OracleResponse | null> => {
  console.log('🔮 Brave Oracle: Starting...')
  console.log('📍 Location:', request.location.city, request.location.country)
  console.log('🌤️  Weather:', request.weather.condition, `${request.weather.temperature}°C`)
  console.log('❓ Question:', request.question)
  
  const { question, weather, location, timestamp } = request
  const lowerQuestion = question.toLowerCase()
  const date = new Date(timestamp)
  const hour = date.getHours()
  
  // Determine question category
  let category: 'food' | 'music' | 'movie' | 'drink' | 'place' | 'wear' | 'activity' | 'stay' | null = null
  let cardType: CardType = CardType.THE_FEAST
  
  if (lowerQuestion.includes('eat') || lowerQuestion.includes('food') || lowerQuestion.includes('hungry')) {
    category = 'food'
    cardType = CardType.THE_FEAST
  } else if (lowerQuestion.includes('listen') || lowerQuestion.includes('music') || lowerQuestion.includes('song')) {
    category = 'music'
    cardType = CardType.THE_SOUND
  } else if (lowerQuestion.includes('watch') || lowerQuestion.includes('movie') || lowerQuestion.includes('show')) {
    category = 'movie'
    cardType = CardType.THE_VISION
  } else if (lowerQuestion.includes('drink') || lowerQuestion.includes('coffee') || lowerQuestion.includes('tea') || lowerQuestion.includes('sip')) {
    category = 'drink'
    cardType = CardType.THE_CHALICE
  } else if (lowerQuestion.includes('go') || lowerQuestion.includes('visit') || lowerQuestion.includes('place') || lowerQuestion.includes('where')) {
    category = 'place'
    cardType = CardType.THE_COMPASS
  } else if (lowerQuestion.includes('wear') || lowerQuestion.includes('outfit') || lowerQuestion.includes('dress') || lowerQuestion.includes('clothes')) {
    category = 'wear'
    cardType = CardType.THE_GARMENT
  } else if (lowerQuestion.includes('do') || lowerQuestion.includes('activity') || lowerQuestion.includes('activities')) {
    category = 'activity'
    cardType = CardType.THE_WANDERER
  } else if (lowerQuestion.includes('stay') || lowerQuestion.includes('home') || lowerQuestion.includes('inside') || lowerQuestion.includes('cozy')) {
    category = 'stay'
    cardType = CardType.THE_HEARTH
  }
  
  console.log('🎴 Category detected:', category || 'none')
  
  if (!category) {
    console.log('⚠️  No category matched, returning null')
    return null
  }
  
  // Generate search query
  const searchQuery = generateSearchQuery(category, weather, location, hour)
  console.log('🔍 Search query:', searchQuery)
  
  // Search via proxy
  const results = await searchBrave(searchQuery)
  
  if (!results || results.length === 0) {
    console.log('⚠️  No search results, falling back')
    return null
  }
  
  console.log('✅ Found', results.length, 'results')
  console.log('🎯 Top result:', results[0].title)
  
  // Pick a random result from top 3 for variety
  const resultIndex = Math.floor(Math.random() * Math.min(3, results.length))
  const selectedResult = results[resultIndex]
  let resultName = selectedResult.title || 'Unknown'
  let resultUrl = selectedResult.url || ''
  
  // Clean up the name (remove extra text)
  resultName = resultName
    .split('|')[0]
    .split('-')[0]
    .split('–')[0]
    .split(':')[0]
    .replace(/\d+\./g, '') // Remove numbers like "5."
    .replace(/Best|Top|Healthy|Restaurants?|For|The|In|2024|2023/gi, '')
    .trim()
  
  // For food/drink/place/activity, create Google Maps search link instead of article link
  if (category === 'food' || category === 'drink' || category === 'place' || category === 'activity') {
    // Extract restaurant/place name from title
    const searchTerm = resultName.length > 3 ? resultName : selectedResult.title.split(' ').slice(0, 3).join(' ')
    resultUrl = `https://www.google.com/maps/search/${encodeURIComponent(searchTerm)}+${encodeURIComponent(location.city)}`
    console.log('🗺️  Using Google Maps link:', resultUrl)
  }
  
  // For wear/stay, keep the article/guide URL as it's informational
  // Music/movie already have their URLs from search results
  
  // Try to generate message with OpenAI first
  let message = await generateAIMessage(question, weather, location, resultName, category)
  
  // Fallback to template if OpenAI fails
  if (!message) {
    console.log('⚠️  OpenAI unavailable, using template')
    message = generateOracleMessage(category, resultName, weather)
  }
  
  console.log('💬 Message:', message)
  console.log('✨ Brave Oracle: Complete!')
  
  return {
    type: 'single',
    cards: [{
      card: cardType,
      message,
      actionUrl: resultUrl
    }]
  }
}

export const getOracleResponse = async (request: OracleRequest): Promise<OracleResponse> => {
  console.log('🎱 Oracle: Generating response')
  console.log('📍 Location:', request.location.city)
  console.log('🌤️  Weather:', request.weather.condition, `${request.weather.temperature}°C`)
  console.log('❓ Question:', request.question)
  
  // Try Brave search first
  try {
    const braveResponse = await getBraveEnhancedResponse(request)
    if (braveResponse) {
      console.log('✅ Using Brave search results')
      return braveResponse
    }
  } catch (error) {
    console.error('❌ Brave search failed:', error)
  }
  
  // Fallback to deterministic
  console.log('🔄 Using deterministic fallback')
  return getDeterministicOracleResponse(request)
}
