import { OracleRequest, OracleResponse } from '@/types/oracle'
import { generateOracleMessage } from '@/services/recommendations'

/**
 * Brave MCP-Enhanced Oracle
 * 
 * Uses Brave Search API via MCP to provide real-time, contextual recommendations
 */

// Helper to extract useful info from Brave search results
const extractRecommendation = (results: any[], category: string) => {
  if (!results || results.length === 0) return null
  
  const firstResult = results[0]
  return {
    name: firstResult.title || 'Unknown',
    description: firstResult.description || '',
    url: firstResult.url || ''
  }
}

// Generate search query based on context
const generateSearchQuery = (
  category: 'food' | 'music' | 'movie' | 'drink' | 'place',
  weather: any,
  location: any,
  hour: number
): string => {
  const temp = weather.temperature
  const condition = weather.condition.toLowerCase()
  const city = location.city
  
  switch (category) {
    case 'food':
      let foodQuery = `best ${city} restaurants`
      if (temp < 10) foodQuery += ' hot soup ramen'
      else if (temp < 20) foodQuery += ' comfort food'
      else foodQuery += ' fresh light meals'
      if (condition.includes('rain')) foodQuery += ' cozy'
      return foodQuery
      
    case 'music':
      let musicQuery = 'best music for'
      if (condition.includes('rain')) musicQuery += ' rainy day jazz'
      else if (condition.includes('storm')) musicQuery += ' stormy weather classical'
      else if (temp > 25) musicQuery += ' summer upbeat'
      else musicQuery += ' relaxing ambient'
      return musicQuery
      
    case 'movie':
      let movieQuery = 'best movies to watch'
      if (condition.includes('rain')) movieQuery += ' rainy day cozy'
      else if (temp > 25) movieQuery += ' summer comedy'
      else movieQuery += ' highly rated'
      return movieQuery
      
    case 'drink':
      let drinkQuery = `best ${city} coffee shops`
      if (temp < 10) drinkQuery += ' hot chocolate'
      else if (temp > 25) drinkQuery += ' iced coffee cold brew'
      return drinkQuery
      
    case 'place':
      let placeQuery = `things to do in ${city}`
      if (condition.includes('rain')) placeQuery += ' indoor museums'
      else if (temp > 25) placeQuery += ' outdoor parks'
      return placeQuery
      
    default:
      return `best ${category} in ${city}`
  }
}

/**
 * Get oracle response enhanced with Brave Search
 * This function would be called by Kiro using MCP
 */
export const getBraveEnhancedResponse = async (
  request: OracleRequest,
  braveSearchResults?: any[]
): Promise<OracleResponse> => {
  const { question, weather, location, timestamp } = request
  const lowerQuestion = question.toLowerCase()
  const date = new Date(timestamp)
  const hour = date.getHours()
  
  // Determine question category
  let category: 'food' | 'music' | 'movie' | 'drink' | 'place' | null = null
  
  if (lowerQuestion.includes('eat') || lowerQuestion.includes('food')) category = 'food'
  else if (lowerQuestion.includes('listen') || lowerQuestion.includes('music')) category = 'music'
  else if (lowerQuestion.includes('watch') || lowerQuestion.includes('movie')) category = 'movie'
  else if (lowerQuestion.includes('drink') || lowerQuestion.includes('coffee')) category = 'drink'
  else if (lowerQuestion.includes('go') || lowerQuestion.includes('place')) category = 'place'
  
  if (!category || !braveSearchResults) {
    // Fallback to deterministic algorithm
    return {
      type: 'single',
      cards: [{
        card: 'THE_FEAST',
        message: 'The oracle awaits clarity. Ask with intention.'
      }]
    }
  }
  
  // Extract recommendation from Brave results
  const recommendation = extractRecommendation(braveSearchResults, category)
  
  if (!recommendation) {
    return {
      type: 'single',
      cards: [{
        card: 'THE_FEAST',
        message: 'The search yields no answers. Try another path.'
      }]
    }
  }
  
  // Generate mystical message
  const message = generateOracleMessage(category, recommendation.name, weather)
  
  // Map category to card type
  const cardMap = {
    food: 'THE_FEAST',
    music: 'THE_SOUND',
    movie: 'THE_VISION',
    drink: 'THE_CHALICE',
    place: 'THE_COMPASS'
  }
  
  return {
    type: 'single',
    cards: [{
      card: cardMap[category] as any,
      message,
      actionUrl: recommendation.url
    }]
  }
}

/**
 * Example usage with Kiro MCP:
 * 
 * 1. User asks: "What should I eat?"
 * 2. Kiro calls Brave MCP: mcp.call('brave_web_search', { query: generateSearchQuery(...) })
 * 3. Kiro passes results to: getBraveEnhancedResponse(request, braveResults)
 * 4. Oracle returns mystical response with real URL
 */

export { generateSearchQuery }
