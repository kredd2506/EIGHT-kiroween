# EIGHT - UI/UX Specification

## Visual Design System

### Color Palette
```css
:root {
  --primary-dark: #0a0a0a;
  --primary-light: #f8f9fa;
  --accent-gold: #d4af37;
  --accent-silver: #c0c0c0;
  --mystical-purple: #6a4c93;
  --weather-blue: #4a90e2;
}
```

### Typography
- **Primary**: Inter (clean, modern)
- **Oracle Text**: Crimson Text (serif, mystical)
- **Card Names**: Cinzel (elegant, tarot-like)

## Component States

### 8-Ball Component
1. **Idle State**
   - Black sphere with floating "8"
   - Subtle glow animation
   - Size: 200px diameter on desktop, 150px mobile

2. **Listening State**
   - Pulsing blue glow
   - "Listening..." text below
   - Voice waveform animation (optional)

3. **Shaking State**
   - Rapid shake animation
   - Motion blur effect
   - Particle effects around ball

4. **Revealing State**
   - Ball flips to show answer window
   - Text appears with typewriter effect
   - Gentle glow on completion

### Card Components
1. **Card Back Design**
   - Dark background with mystical pattern
   - Golden border
   - EIGHT logo in center

2. **Card Front Design**
   - Unique artwork for each card
   - Card name at bottom
   - Consistent border styling

3. **Card Animations**
   - 3D flip effect (CSS transform)
   - Stagger timing: 0.2s between cards
   - Hover effects for interactivity

## Layout Specifications

### Desktop Layout (1024px+)
```
┌─────────────────────────────────────┐
│           Weather Info              │
├─────────────────────────────────────┤
│                                     │
│         [8-Ball Component]          │
│                                     │
├─────────────────────────────────────┤
│        Input Section                │
│    [Voice] [Text Input] [Shake]     │
└─────────────────────────────────────┘
```

### Mobile Layout (< 768px)
```
┌─────────────────┐
│   Weather Info  │
├─────────────────┤
│                 │
│   [8-Ball]      │
│                 │
├─────────────────┤
│ [Voice] [Text]  │
│    [Shake]      │
└─────────────────┘
```

## Interaction Patterns

### Voice Input Flow
1. Tap microphone icon
2. Ball enters listening state
3. Speak question (auto-stop after silence)
4. Confirmation of captured text
5. Shake to activate oracle

### Text Input Flow
1. Type in input field
2. Press Enter or tap submit
3. Ball shows ready state
4. Shake to activate oracle

### Shake Detection
- **Desktop**: Click and drag ball vigorously
- **Mobile**: Physical device shake
- **Fallback**: Double-tap ball

## Responsive Breakpoints
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px  
- **Desktop**: 1024px+

## Accessibility Features
- ARIA labels for all interactive elements
- Keyboard navigation support
- High contrast mode compatibility
- Screen reader announcements for state changes
- Alternative text for card images

## Loading States
- Skeleton loaders for weather data
- Spinner during API calls
- Progressive image loading for cards
- Graceful degradation for failed requests

## Error Handling
- Microphone permission denied
- Location access blocked
- Network connectivity issues
- API rate limiting
- Fallback to text input when voice fails