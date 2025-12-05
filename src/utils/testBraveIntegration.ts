/**
 * Test script for Brave Search integration
 * Run this to verify Brave API is working with the oracle
 */

import { getOracleResponse } from '@/services/oracle'
import { OracleRequest } from '@/types/oracle'

export const testBraveIntegration = async () => {
  console.log('🧪 Testing Brave Search Integration...\n')

  // Mock weather and location data
  const mockRequest: OracleRequest = {
    question: 'What should I eat?',
    weather: {
      condition: 'Rain',
      temperature: 8,
      description: 'light rain',
      humidity: 80,
      windSpeed: 5,
      city: 'Seattle',
      country: 'US'
    },
    location: {
      latitude: 47.6062,
      longitude: -122.3321,
      city: 'Seattle',
      country: 'US'
    },
    timestamp: new Date().toISOString()
  }

  try {
    console.log('📍 Location:', mockRequest.location.city)
    console.log('🌤️  Weather:', mockRequest.weather.condition, `${mockRequest.weather.temperature}°C`)
    console.log('❓ Question:', mockRequest.question)
    console.log('\n⏳ Calling oracle...\n')

    const response = await getOracleResponse(mockRequest)

    console.log('✅ Response received!')
    console.log('📋 Type:', response.type)
    console.log('🎴 Card:', response.cards[0].card)
    console.log('💬 Message:', response.cards[0].message)
    console.log('🔗 URL:', response.cards[0].actionUrl || 'No URL')

    if (response.cards[0].actionUrl) {
      console.log('\n✨ Brave Search integration working!')
    } else {
      console.log('\n⚠️  Using deterministic fallback (Brave may have failed)')
    }

    return response
  } catch (error) {
    console.error('❌ Test failed:', error)
    throw error
  }
}

// Test different categories
export const testAllCategories = async () => {
  const questions = [
    'What should I eat?',
    'What should I listen to?',
    'What should I watch?',
    'What should I drink?',
    'Where should I go?'
  ]

  const mockWeather = {
    condition: 'Clear',
    temperature: 20,
    description: 'clear sky',
    humidity: 60,
    windSpeed: 3,
    city: 'San Francisco',
    country: 'US'
  }

  const mockLocation = {
    latitude: 37.7749,
    longitude: -122.4194,
    city: 'San Francisco',
    country: 'US'
  }

  console.log('🧪 Testing all categories...\n')

  for (const question of questions) {
    console.log(`\n${'='.repeat(50)}`)
    console.log(`Testing: "${question}"`)
    console.log('='.repeat(50))

    const request: OracleRequest = {
      question,
      weather: mockWeather,
      location: mockLocation,
      timestamp: new Date().toISOString()
    }

    try {
      const response = await getOracleResponse(request)
      console.log('✅ Card:', response.cards[0].card)
      console.log('💬 Message:', response.cards[0].message)
      console.log('🔗 Has URL:', !!response.cards[0].actionUrl)
    } catch (error) {
      console.error('❌ Failed:', error)
    }

    // Wait a bit between requests
    await new Promise(resolve => setTimeout(resolve, 500))
  }

  console.log('\n✨ All tests complete!')
}

// Export for console testing
if (typeof window !== 'undefined') {
  (window as any).testBrave = testBraveIntegration;
  (window as any).testAllCategories = testAllCategories
  console.log('💡 Test functions available:')
  console.log('   - testBrave()')
  console.log('   - testAllCategories()')
}
