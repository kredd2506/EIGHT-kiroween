# Dynamic Oracle System - Complete Guide

## Overview
EIGHT now features a fully dynamic oracle system that provides unique, contextual responses every time. No more repetitive messages or static recommendations!

## How It Works

### Two-Tier System

**Tier 1: Brave Search + OpenAI (Primary)**
- Uses Brave Search API to find real recommendations
- OpenAI GPT-4o-mini generates unique mystical messages
- Provides actionable URLs (Google Maps, YouTube, articles)

**Tier 2: Enhanced Deterministic (Fallback)**
- Activates if Brave/OpenAI unavailable
- Still uses dynamic search for most cards
- Multiple message variations per weather condition
- Time-based rotation for variety

## All 8 Cards - Fully Dynamic

### 1. THE FEAST (EAT) 🍜
**Searches for:** Restaurants, food types based on weather/time
- Cold: Ramen, pho, hot pot, soup, stew, curry
- Mild: Pasta, pizza, burger, tacos, sushi
- Hot: Salad, poke, smoothie bowls, mediterranean

**Returns:** Google Maps link to specific restaurants
**Message Example:** "Cold seeks warmth. Tonkotsu ramen awaits."

### 2. THE SOUND (LISTEN) 🎵
**Searches for:** Music playlists, genres based on weather
- Rain: Jazz, lofi, ambient, acoustic
- Storm: Orchestral, rock, metal, dramatic
- Hot: Summer hits, tropical house, reggae
- Cold: Folk, classical, indie acoustic

**Returns:** YouTube music links
**Message Example:** "Rain whispers secrets. Jazz soothes the soul."

### 3. THE VISION (WATCH) 🎬
**Searches for:** Movies based on weather/mood
- Rain: Mystery, noir, romantic drama
- Storm: Action thriller, disaster, sci-fi
- Hot: Comedy, adventure, feel-good
- Cold: Winter drama, heartwarming, fantasy

**Returns:** Movie trailer/info links
**Message Example:** "Storms outside, noir within. Blade Runner."

### 4. THE CHALICE (SIP) ☕
**Searches for:** Coffee shops, drink types based on temperature
- Cold: Hot chocolate, latte, chai, matcha
- Mild: Espresso, americano, flat white
- Hot: Iced coffee, cold brew, iced matcha

**Returns:** Google Maps link to coffee shops
**Message Example:** "Cold hands seek warmth. Espresso. 3 blocks."

### 5. THE COMPASS (GO) 🧭
**Searches for:** Places to visit based on weather
- Rain: Museums, galleries, indoor markets, libraries
- Hot: Parks, beaches, gardens, trails
- Cold: Cafes, bookstores, spas, theaters
- Mild: Historic sites, neighborhoods, markets

**Returns:** Google Maps link to locations
**Message Example:** "North. The market opens in golden light."

### 6. THE GARMENT (WEAR) 👔
**Searches for:** Fashion/outfit ideas based on weather
- Rain: Waterproof fashion, rain gear style
- Cold: Winter fashion, layering style
- Hot: Summer outfits, breathable clothing
- Mild: Spring outfits, casual fashion

**Returns:** Fashion guide/article links
**Message Example:** "Dress for two skies. Sun hides behind gray."

### 7. THE WANDERER (DO) 🚶
**Searches for:** Activities based on weather
- Rain: Indoor activities, museums, escape rooms, bowling
- Hot: Outdoor activities, hiking, parks, concerts
- Cold: Winter activities, ice skating, indoor sports
- Mild: Local events, weekend activities, attractions

**Returns:** Google Maps link to activity locations
**Message Example:** "The mist clears at 4. Walk the BeltLine."

### 8. THE HEARTH (STAY) 🏠
**Searches for:** Home activity ideas based on weather
- Storm: Cozy storm day activities, indoor comfort
- Rain: Rainy day at home, relaxing ideas
- Cold: Winter home activities, hygge lifestyle
- General: Self care, peaceful home time

**Returns:** Activity guide/article links
**Message Example:** "The storm says rest. Blanket. Book. Tea."

## Vague Questions - 3-Card Spread

When you ask vague questions like "I am bored" or "What should I do?", EIGHT gives you a 3-card spread:

### Random Selection
- Picks 3 different cards from all 8 possibilities
- Uses timestamp-based shuffling for variety
- Every question gets a unique combination

### Example Spreads

**Rainy Day:**
- THE_VISION: "Rain meets neon. Blade Runner awaits." → Movie
- THE_CHALICE: "Drops fall. Hot chocolate soothes." → Coffee shop
- THE_HEARTH: "Storm rages. Blanket fort beckons." → Home activity

**Sunny Day:**
- THE_FEAST: "Heat demands ocean. Fresh poke refreshes." → Restaurant
- THE_WANDERER: "Sun blazes. Outdoor adventures call." → Hiking trail
- THE_COMPASS: "Warmth beckons. Parks await." → Local park

**Cold Day:**
- THE_SOUND: "Cold crystallizes beauty. Baroque winter speaks." → Classical music
- THE_GARMENT: "Freeze demands wool. Bundle up." → Winter fashion
- THE_CHALICE: "Cold hands seek warmth. Chai calls." → Tea shop

## Message Variety

### Multiple Options Per Scenario
Each card has 5+ different messages per weather condition that rotate based on:
- Time of day (morning/evening)
- Day of week (weekend/weekday)
- Temperature ranges
- Weather conditions
- 30-minute time seed

### OpenAI Generation
When available, OpenAI creates completely unique messages following the oracle personality:
- Short, poetic phrases (under 15 words)
- Weather as metaphor
- Confident declarations
- Actionable guidance

## Search Query Rotation

Queries change every 30 minutes to provide fresh results:
- Food: 6+ cuisine types per temperature range
- Music: 4+ genres per weather condition
- Movies: 4+ types per weather condition
- Drinks: 5+ drink types per temperature
- Places: 7+ location types per weather
- Activities: 6+ activity types per weather
- Fashion: 4+ style types per weather
- Home: 4+ activity types per weather

## Technical Implementation

### API Flow
1. User asks question
2. System determines category (or picks 3 random for vague questions)
3. Brave Search finds real recommendations
4. OpenAI generates mystical message
5. Returns card(s) with actionable URLs

### Fallback Chain
1. Try Brave + OpenAI (best experience)
2. Try Brave + template messages
3. Use enhanced deterministic with search
4. Use static fallback messages (last resort)

## Result
Every interaction with EIGHT feels fresh, contextual, and genuinely helpful. The oracle truly knows the sky and provides wisdom that adapts to your moment.
