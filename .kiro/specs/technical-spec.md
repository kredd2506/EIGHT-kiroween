# EIGHT - Technical Specification

## Architecture Overview

### Frontend Stack
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: CSS transitions + Framer Motion (optional)

### API Integrations
- **Weather**: OpenWeather API (weather data + geocoding)
- **Search**: Brave Search API (real-time recommendations)
- **AI Oracle**: Claude API (optional, via MCP)
- **Location**: Browser Geolocation API + Manual picker
- **Voice**: Web Speech API
- **Motion**: DeviceMotion API

## Component Architecture

```
App
├── EightBall (main container)
│   ├── BallIdle (floating 8)
│   ├── BallShaking (animation)
│   └── BallRevealing (flip animation)
├── CardSpread (three-card layout)
│   └── TarotCard (individual card)
├── InputSection
│   ├── VoiceInput (speech-to-text)
│   └── TextInput (fallback)
├── LocationPicker (manual location selection)
│   └── LocationSearch (geocoding search)
└── WeatherDisplay (context info)
```

## State Management

### Global State (Context/Zustand)
```typescript
interface AppState {
  question: string
  isListening: boolean
  isShaking: boolean
  weather: WeatherData | null
  location: GeolocationData | null
  oracleResponse: OracleResponse | null
  currentView: 'idle' | 'listening' | 'shaking' | 'revealing'
}
```

### Key Hooks
- `useWeather()` - Fetches current conditions
- `useGeolocation()` - Gets user location
- `useSpeechRecognition()` - Voice input handling
- `useShake()` - Motion detection
- `useOracle()` - AI response generation

## API Specifications

### Oracle Request Format
```typescript
interface OracleRequest {
  question: string
  weather: {
    condition: string
    temperature: number
    description: string
  }
  location: {
    city: string
    coordinates: [number, number]
  }
  timestamp: string
}
```

### Oracle Response Format
```typescript
interface OracleResponse {
  type: 'single' | 'spread'
  cards: Array<{
    card: CardType
    message: string
    actionUrl?: string
  }>
}
```

## Animation Specifications

### Ball States
1. **Idle**: Gentle floating animation
2. **Listening**: Pulsing glow effect
3. **Shaking**: Vigorous shake with blur
4. **Revealing**: Flip to show answer

### Card Reveal
1. Ball dissolves into particles
2. Three cards fade in from center
3. Cards flip sequentially (0.2s delay each)
4. Final glow effect on completion

## Performance Requirements
- Initial load: < 2 seconds
- Voice recognition: < 1 second response
- API calls: < 3 seconds total
- Animations: 60fps on mobile devices

## Security Considerations
- API keys via environment variables
- No sensitive data in localStorage
- HTTPS required for geolocation/voice APIs
- Rate limiting on Oracle API calls

## Current Implementation Status

### ✅ Completed Features
- Core 8-ball UI with animations
- Text and voice input
- Shake detection (device motion + manual)
- Weather integration (OpenWeather API)
- Location picker with geocoding search
- Brave Search integration for real-time recommendations
- Deterministic algorithm fallback
- Three-card spread system
- Oracle personality implementation
- Caching system (5-minute TTL)

### 🔧 Technical Fixes
- Fixed TypeScript errors in LocationPicker
- Changed `NodeJS.Timeout` to `number` for browser compatibility
- Added proper environment variable type definitions
- Implemented graceful API fallbacks

### 🎯 Ready for Enhancement
- MCP integration configured (see ai-enhancement spec)
- Agent hooks ready to implement
- Analytics system designed
- Steering documents in place