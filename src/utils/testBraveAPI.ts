/**
 * Direct Brave API Test
 * Tests the Brave Search API endpoint directly
 */

export const testBraveAPIDirectly = async (apiKey: string) => {
  const endpoint = 'https://api.search.brave.com/res/v1/web/search'
  const query = 'test search'
  
  console.log('🔍 Testing Brave API Directly...\n')
  console.log(`Endpoint: ${endpoint}`)
  console.log(`Query: ${query}`)
  console.log(`API Key: ${apiKey.substring(0, 10)}...`)
  
  try {
    const response = await fetch(`${endpoint}?q=${encodeURIComponent(query)}&count=3`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Accept-Encoding': 'gzip',
        'X-Subscription-Token': apiKey
      }
    })
    
    console.log(`\nResponse Status: ${response.status}`)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.log('❌ Error Response:', errorText)
      return { success: false, error: errorText }
    }
    
    const data = await response.json()
    console.log('✅ Success! Results:', data.web?.results?.length || 0, 'items')
    
    if (data.web?.results?.[0]) {
      console.log('\nFirst Result:')
      console.log(`  Title: ${data.web.results[0].title}`)
      console.log(`  URL: ${data.web.results[0].url}`)
    }
    
    return { success: true, data }
    
  } catch (error) {
    console.log('❌ Request Failed:', error)
    return { success: false, error }
  }
}

// Test function you can call from console
export const runBraveTest = async () => {
  const apiKey = import.meta.env.VITE_BRAVE_API_KEY
  
  if (!apiKey) {
    console.log('❌ No API key found in environment')
    return
  }
  
  return await testBraveAPIDirectly(apiKey)
}

// Example usage for oracle integration
export const searchBraveForRecommendation = async (
  category: string,
  weather: string,
  location: string
) => {
  const apiKey = import.meta.env.VITE_BRAVE_API_KEY
  
  if (!apiKey) {
    console.log('⚠️  Brave API key not configured')
    return null
  }
  
  const query = `best ${category} for ${weather} weather in ${location}`
  const endpoint = 'https://api.search.brave.com/res/v1/web/search'
  
  try {
    const response = await fetch(`${endpoint}?q=${encodeURIComponent(query)}&count=5`, {
      headers: {
        'Accept': 'application/json',
        'X-Subscription-Token': apiKey
      }
    })
    
    if (!response.ok) {
      throw new Error(`Brave API error: ${response.status}`)
    }
    
    const data = await response.json()
    return data.web?.results || []
    
  } catch (error) {
    console.error('Brave search failed:', error)
    return null
  }
}
