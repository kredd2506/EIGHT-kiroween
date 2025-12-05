# 🎱 EIGHT — Project Plan

> **"Shake the ball. The sky decides the answer."**

---

## 📋 Project Overview

**Name:** EIGHT  
**Tagline:** Weather-Powered Life Oracle  
**Category:** Resurrection (Magic 8-Ball reimagined) + Frankenstein (Weather + Voice + AI + Tarot)

**The Pitch:**  
The Magic 8-Ball (1946) was iconic but useless—random answers to real questions. EIGHT resurrects this dead tech by making the oracle *actually wise*. It combines weather data, location, time, and AI to give contextual, actionable answers. Ask a specific question? The ball flips to reveal one answer. Ask something vague? The ball dissolves into a three-card tarot spread.

---

## 🏗️ Repository Structure

```
eight/
├── .kiro/                          # REQUIRED - Kiro configuration
│   ├── specs/
│   │   ├── product-spec.md         # Product requirements
│   │   ├── technical-spec.md       # Technical architecture
│   │   └── ui-spec.md              # UI/UX specifications
│   ├── hooks/
│   │   ├── pre-commit.md           # Pre-commit automation
│   │   └── on-save.md              # On-save workflows
│   └── steering/
│       ├── project-context.md      # Project overview for Kiro
│       ├── code-style.md           # Coding conventions
│       └── oracle-personality.md   # AI response personality guide
│
├── src/
│   ├── components/
│   │   ├── EightBall/
│   │   │   ├── EightBall.tsx       # Main 8-ball component
│   │   │   ├── EightBall.css       # Ball styles & animations
│   │   │   └── ShakeDetector.ts    # Device motion detection
│   │   ├── Cards/
│   │   │   ├── TarotCard.tsx       # Single card component
│   │   │   ├── CardSpread.tsx      # Three-card spread layout
│   │   │   └── CardFlip.css        # Flip animations
│   │   ├── Input/
│   │   │   ├── VoiceInput.tsx      # Speech-to-text
│   │   │   └── TextInput.tsx       # Text input fallback
│   │   └── Weather/
│   │       └── WeatherDisplay.tsx  # Current conditions display
│   │
│   ├── hooks/
│   │   ├── useWeather.ts           # Weather API hook
│   │   ├── useGeolocation.ts       # Location hook
│   │   ├── useSpeechRecognition.ts # Voice input hook
│   │   └── useShake.ts             # Shake detection hook
│   │
│   ├── services/
│   │   ├── weather.ts              # OpenWeather API
│   │   ├── oracle.ts               # Claude API integration
│   │   └── places.ts               # Places/recommendations API
│   │
│   ├── types/
│   │   ├── cards.ts                # Card type definitions
│   │   ├── weather.ts              # Weather types
│   │   └── oracle.ts               # Oracle response types
│   │
│   ├── constants/
│   │   ├── cards.ts                # Card definitions & metadata
│   │   └── prompts.ts              # Oracle system prompts
│   │
│   ├── utils/
│   │   ├── questionClassifier.ts   # Specific vs vague detection
│   │   └── weatherMood.ts          # Weather to mood mapping
│   │
│   ├── assets/
│   │   └── cards/                  # Your custom card artwork
│   │       ├── the-feast.png
│   │       ├── the-garment.png
│   │       ├── the-sound.png
│   │       ├── the-vision.png
│   │       ├── the-wanderer.png
│   │       ├── the-compass.png
│   │       ├── the-chalice.png
│   │       ├── the-hearth.png
│   │       └── card-back.png
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── public/
│   └── favicon.ico
│
├── .env.example                    # Environment variables template
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── README.md                       # Project documentation
└── LICENSE                         # MIT License
```

---

## 🎯 Features Breakdown

### Core Features (MVP)

| Feature | Description | Priority |
|---------|-------------|----------|
| 8-Ball UI | Idle state with floating "8" | P0 |
| Text Input | Type your question | P0 |
| Voice Input | Speech-to-text via Web Speech API | P0 |
| Shake Detection | Device motion or tap to trigger | P0 |
| Weather Integration | Live weather via OpenWeather API | P0 |
| Location | Browser geolocation | P0 |
| Oracle Brain | Claude API for contextual answers | P0 |
| Single Answer | Ball flip animation for specific Q | P0 |
| Three Card Spread | Card reveal for vague Q | P0 |
| Card Artwork | 8 custom tarot cards (your art) | P0 |

### Nice-to-Have Features

| Feature | Description | Priority |
|---------|-------------|----------|
| Voice Mood Detection | Analyze tone for better suggestions | P1 |
| Shake Intensity | Gentle vs hard shake = safe vs adventurous | P1 |
| Sound Effects | Mystical sounds on reveal | P1 |
| Share Results | Share card spread as image | P2 |
| History | Recent readings saved locally | P2 |
| Ambient Background | Weather-reactive background animation | P2 |

---

## 🃏 The Eight Cards

| Card | Category | Triggers | Example Response |
|------|----------|----------|------------------|
| **The Feast** | EAT | "hungry", "eat", "food", "dinner", "lunch" | "Warmth calls. Ramen at Ton Ton, 0.4 mi." |
| **The Garment** | WEAR | "wear", "dress", "outfit", "clothes" | "Layer light. Sun breaks through at noon." |
| **The Sound** | LISTEN | "listen", "music", "podcast", "playlist" | "Let the rain in. Lofi beats await." |
| **The Vision** | WATCH | "watch", "movie", "show", "netflix" | "Storms outside, noir within. Blade Runner." |
| **The Wanderer** | DO | "do", "bored", "activity", "fun" | "The mist clears at 4. Walk the BeltLine." |
| **The Compass** | GO | "go", "visit", "place", "where" | "North. The market opens in golden light." |
| **The Chalice** | SIP | "drink", "coffee", "tea", "cocktail" | "Cold hands seek warmth. Espresso. 3 blocks." |
| **The Hearth** | STAY | "stay", "home", "inside", "cozy" | "The storm says rest. Blanket. Book. Tea." |

---

## 🔮 Oracle Personality

The oracle speaks in a specific voice:

**DO:**
- Short, poetic phrases
- Weather as metaphor
- Actionable but mysterious
- Confident, not wishy-washy

**DON'T:**
- "I recommend..."
- "Based on current conditions..."
- Long explanations
- Generic suggestions

**Examples:**

| Instead of... | EIGHT says... |
|---------------|---------------|
| "I recommend visiting a coffee shop because it's cold outside." | "Cold seeks warmth. Coffee awaits. 3 blocks north." |
| "You should probably stay inside since it's raining." | "The sky weeps. Honor it. Stay in." |
| "Based on the weather, I suggest wearing layers." | "Dress for two skies. Sun hides behind the gray." |

---

## 🛠️ Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                             │
│                     React + TypeScript                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │ Voice Input │  │ Text Input  │  │ Shake Detection     │ │
│  │ Web Speech  │  │             │  │ DeviceMotion API    │ │
│  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘ │
│         └────────────────┼────────────────────┘            │
│                          ▼                                  │
│              ┌───────────────────────┐                     │
│              │    Question Input     │                     │
│              └───────────┬───────────┘                     │
└──────────────────────────┼──────────────────────────────────┘
                           ▼
┌──────────────────────────────────────────────────────────────┐
│                     CONTEXT LAYER                            │
│  ┌──────────────┐  ┌────────────┐  ┌────────────────────┐   │
│  │ OpenWeather  │  │ Geolocation│  │ Time/Date          │   │
│  │ API          │  │ Browser API│  │                    │   │
│  └──────────────┘  └────────────┘  └────────────────────┘   │
└──────────────────────────┬───────────────────────────────────┘
                           ▼
┌──────────────────────────────────────────────────────────────┐
│                      ORACLE ENGINE                           │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                    Claude API                          │ │
│  │                                                        │ │
│  │  Input: question + weather + location + time           │ │
│  │                                                        │ │
│  │  Output: {                                             │ │
│  │    type: "single" | "spread",                          │ │
│  │    cards: [{ card, message, action_url? }]             │ │
│  │  }                                                     │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────────┬───────────────────────────────────┘
                           ▼
┌──────────────────────────────────────────────────────────────┐
│                      RENDERING                               │
│  ┌─────────────────┐         ┌─────────────────────────┐    │
│  │ Single: Ball    │   OR    │ Spread: Three Cards     │    │
│  │ Flip Animation  │         │ Reveal Animation        │    │
│  └─────────────────┘         └─────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

---

## 📅 Development Timeline

### Phase 1: Foundation (Day 1-2)
- [ ] Initialize Vite + React + TypeScript project
- [ ] Set up Tailwind CSS
- [ ] Create `.kiro/` directory structure with specs
- [ ] Build basic 8-ball component (static)
- [ ] Implement text input
- [ ] Set up OpenWeather API integration
- [ ] Set up geolocation hook

### Phase 2: Core Interactions (Day 3-4)
- [ ] Implement voice input (Web Speech API)
- [ ] Build shake detection (DeviceMotion API)
- [ ] Create ball shake animation
- [ ] Build ball flip animation (single answer)
- [ ] Integrate Claude API for oracle responses

### Phase 3: Card System (Day 5-6)
- [ ] Design card component structure
- [ ] Build card flip animation
- [ ] Create three-card spread layout
- [ ] Implement question classifier (specific vs vague)
- [ ] Add transition: ball → cards
- [ ] Integrate your custom card artwork

### Phase 4: Polish & Deploy (Day 7)
- [ ] Add sound effects (optional)
- [ ] Weather-reactive background (optional)
- [ ] Mobile responsiveness
- [ ] Error handling & loading states
- [ ] Deploy to Vercel/Netlify
- [ ] Record demo video

---

## 🎬 Demo Video Outline (3 minutes)

```
0:00 - 0:20  │ HOOK
             │ "The Magic 8-Ball died in the 90s. We brought it back."
             │ Show the app, ask "What should I eat?" → ball flips → answer
             │
0:20 - 0:50  │ THE PROBLEM
             │ "The original was random. Useless. But the ritual was magic."
             │ "What if the ball actually knew... the weather, your location, 
             │  the time, what's nearby?"
             │
0:50 - 1:30  │ SPECIFIC QUESTION DEMO
             │ Voice: "What should I drink?"
             │ Shake the phone/tap
             │ Ball flips → "Cold hands seek warmth. Espresso. 3 blocks."
             │ Show the weather context (48°F, drizzle)
             │
1:30 - 2:15  │ VAGUE QUESTION DEMO
             │ Voice: "I'm bored"
             │ Shake
             │ Ball dissolves → Three cards emerge
             │ THE SOUND (lofi playlist) + THE FEAST (pho nearby) + THE WANDERER (walk later)
             │ "When you don't know what you want, the cards guide you."
             │
2:15 - 2:45  │ TECHNICAL HIGHLIGHTS
             │ Quick screen share of:
             │ - .kiro/ specs structure
             │ - Weather API integration
             │ - Claude prompt for oracle personality
             │ "Built with Kiro's spec-driven development..."
             │
2:45 - 3:00  │ CLOSE
             │ "EIGHT. The oracle that actually knows."
             │ Show logo, GitHub link
```

---

## 📝 Kiro Usage Write-Up

### Spec-Driven Development

```markdown
## How I used Kiro Specs

I structured my specs into three documents:

1. **product-spec.md** - Defined the user journey:
   - Ask question (voice/text)
   - Shake interaction
   - Single vs spread response logic
   - Oracle personality guidelines

2. **technical-spec.md** - Defined architecture:
   - Component hierarchy
   - API integration patterns
   - State management approach
   - Animation specifications

3. **ui-spec.md** - Defined visual states:
   - 8-ball idle, listening, shaking, revealing
   - Card flip sequence
   - Transition animations

This approach meant Kiro understood the FULL context before generating 
any code. When I asked for the "shake detection hook," Kiro already 
knew it needed to trigger either a ball flip OR card spread based on 
question type.
```

### Steering Docs

```markdown
## How I used Steering

My `oracle-personality.md` steering doc was crucial. It contained:

- Example oracle responses (poetic, short, weather-metaphor)
- Anti-patterns to avoid ("I recommend...", long explanations)
- The 8 card types and their domains

When generating the Claude API prompt, Kiro referenced this steering 
doc to produce prompts that matched the oracle's voice perfectly.
```

### Agent Hooks

```markdown
## How I used Hooks

1. **pre-commit hook**: Auto-runs TypeScript type checking and ensures 
   no API keys are exposed in committed code.

2. **on-save hook**: When saving any component file, automatically 
   updates the component index exports.
```

---

## 🚀 Deployment

**Recommended:** Vercel (free tier)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# - VITE_OPENWEATHER_API_KEY
# - VITE_CLAUDE_API_KEY (or proxy endpoint)
```

**Alternative:** Netlify, Cloudflare Pages

---

## 🔑 Environment Variables

```env
# .env.example
VITE_OPENWEATHER_API_KEY=your_openweather_key
VITE_CLAUDE_API_KEY=your_claude_key  # Or use proxy
VITE_GOOGLE_PLACES_API_KEY=your_places_key  # Optional, for place links
```

---

## 📄 License

MIT License — Required for hackathon submission.

---

## ✅ Submission Checklist

- [ ] Public GitHub repo with MIT license
- [ ] `.kiro/` directory at root (NOT in .gitignore)
- [ ] Working deployment URL
- [ ] 3-minute demo video (YouTube/Vimeo)
- [ ] Category identified: **Resurrection** (primary) + **Frankenstein** (bonus)
- [ ] Kiro usage write-up complete

---

## 🎱 Let's Build This!

Ready to start? First steps:
1. Create the repo
2. Set up `.kiro/` structure with specs
3. Initialize Vite project
4. Build the 8-ball component

Want me to generate any of these files?
