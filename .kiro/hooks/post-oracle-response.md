---
name: "Oracle Response Analytics"
trigger: "manual"
description: "Log analytics data after each oracle response for continuous improvement"
---

# Post-Oracle Response Hook

This hook runs after every oracle response to collect analytics and improve recommendations.

## Purpose

Track user interactions with oracle responses to:
- Understand usage patterns
- Improve recommendation quality
- Identify popular question types
- Optimize for weather conditions

## Actions

### 1. Log Response Data

```typescript
interface OracleAnalytics {
  timestamp: string
  sessionId: string
  question: string
  questionType: 'food' | 'music' | 'movie' | 'drink' | 'place' | 'vague'
  weather: {
    temperature: number
    condition: string
    city: string
  }
  response: {
    type: 'single' | 'spread'
    cards: string[]
    messages: string[]
  }
  userAction?: {
    clickedLink: boolean
    timeToAction: number
    cardClicked?: string
  }
}
```

### 2. Store in Local Analytics

```typescript
// Append to localStorage analytics
const analytics = JSON.parse(localStorage.getItem('eight_analytics') || '[]')
analytics.push(analyticsData)
localStorage.setItem('eight_analytics', JSON.stringify(analytics))
```

### 3. Aggregate Patterns

```typescript
// Calculate metrics
const metrics = {
  totalQuestions: analytics.length,
  questionTypeDistribution: calculateDistribution(analytics, 'questionType'),
  weatherImpact: analyzeWeatherCorrelation(analytics),
  engagementRate: calculateEngagement(analytics)
}
```

## Implementation

Add to `src/services/analytics.ts`:

```typescript
export const logOracleResponse = (data: OracleAnalytics) => {
  try {
    const analytics = getAnalytics()
    analytics.push({
      ...data,
      timestamp: new Date().toISOString()
    })
    saveAnalytics(analytics)
  } catch (error) {
    console.error('Analytics logging failed:', error)
  }
}
```

## Benefits

- **Data-Driven Decisions**: Improve based on actual usage
- **User Understanding**: Know what users really want
- **Quality Improvement**: Identify weak recommendations
- **Performance Tracking**: Monitor response times
