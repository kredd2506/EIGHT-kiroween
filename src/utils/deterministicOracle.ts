import { OracleRequest, OracleResponse } from '@/types/oracle'
import { CardType } from '@/types/cards'
import { 
  searchMusic, 
  searchMovie, 
  searchFood, 
  searchDrink, 
  searchPlace,
  generateOracleMessage 
} from '@/services/recommendations'

// Deterministic hash function to generate consistent results
const hashString = (str: string): number => {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash)
}

// Generate a deterministic index based on multiple factors
const getDeterministicIndex = (
  question: string,
  weather: string,
  location: string,
  hour: number,
  dayOfWeek: number,
  arrayLength: number
): number => {
  const combined = `${question}-${weather}-${location}-${hour}-${dayOfWeek}`
  const hash = hashString(combined)
  return hash % arrayLength
}

// Food recommendations database
const FOOD_OPTIONS = {
  veryCold: {
    snow: [
      { name: 'Hot Ramen', url: 'https://www.ubereats.com/search?q=ramen', message: 'Snow falls. Hot ramen warms the soul.' },
      { name: 'Pho', url: 'https://www.doordash.com/search/?query=pho', message: 'Winter demands broth. Vietnamese pho heals.' },
      { name: 'Hot Pot', url: 'https://www.grubhub.com/search?searchTerm=hot%20pot', message: 'Cold bites deep. Hot pot gathers warmth.' }
    ],
    default: [
      { name: 'French Onion Soup', url: 'https://www.ubereats.com/search?q=french%20onion%20soup', message: 'Cold commands comfort. Soup with melted cheese.' },
      { name: 'Beef Stew', url: 'https://www.doordash.com/search/?query=beef%20stew', message: 'Freeze demands substance. Hearty stew awaits.' },
      { name: 'Chicken Noodle Soup', url: 'https://www.grubhub.com/search?searchTerm=chicken%20soup', message: 'Warmth in a bowl. Classic comfort calls.' }
    ]
  },
  cool: {
    rain: [
      { name: 'Grilled Cheese & Tomato Soup', url: 'https://www.ubereats.com/search?q=grilled%20cheese', message: 'Rain whispers comfort. Golden grilled cheese.' },
      { name: 'Mac and Cheese', url: 'https://www.doordash.com/search/?query=mac%20and%20cheese', message: 'Drizzle demands indulgence. Creamy mac awaits.' },
      { name: 'Chicken Pot Pie', url: 'https://www.grubhub.com/search?searchTerm=pot%20pie', message: 'Rain taps the window. Pot pie warms within.' }
    ],
    default: [
      { name: 'Pasta Carbonara', url: 'https://www.ubereats.com/search?q=carbonara', message: 'Cool air craves richness. Carbonara satisfies.' },
      { name: 'Lasagna', url: 'https://www.doordash.com/search/?query=lasagna', message: 'Comfort in layers. Italian warmth beckons.' },
      { name: 'Chicken Alfredo', url: 'https://www.grubhub.com/search?searchTerm=alfredo', message: 'Creamy dreams manifest. Alfredo calls.' }
    ]
  },
  mild: {
    cloudy: [
      { name: 'Pad Thai', url: 'https://www.ubereats.com/search?q=pad%20thai', message: 'Gray skies, bright flavors. Thai noodles dance.' },
      { name: 'Stir-Fry', url: 'https://www.doordash.com/search/?query=stir%20fry', message: 'Balance calls. Vegetables and protein unite.' },
      { name: 'Fried Rice', url: 'https://www.grubhub.com/search?searchTerm=fried%20rice', message: 'Simple perfection. Wok-tossed satisfaction.' }
    ],
    default: [
      { name: 'Turkey Club Sandwich', url: 'https://www.ubereats.com/search?q=club%20sandwich', message: 'Perfect balance. Triple-decker delight.' },
      { name: 'Chicken Caesar Wrap', url: 'https://www.doordash.com/search/?query=caesar%20wrap', message: 'Portable perfection. Caesar in hand.' },
      { name: 'Panini', url: 'https://www.grubhub.com/search?searchTerm=panini', message: 'Pressed to perfection. Warm sandwich calls.' }
    ]
  },
  warm: {
    clear: [
      { name: 'Greek Salad', url: 'https://www.ubereats.com/search?q=greek%20salad', message: 'Sun blazes. Mediterranean freshness cools.' },
      { name: 'Poke Bowl', url: 'https://www.doordash.com/search/?query=poke%20bowl', message: 'Heat demands ocean. Fresh poke refreshes.' },
      { name: 'Caprese Salad', url: 'https://www.grubhub.com/search?searchTerm=caprese', message: 'Tomato, mozzarella, basil. Summer trinity.' }
    ],
    default: [
      { name: 'Gelato', url: 'https://www.ubereats.com/search?q=gelato', message: 'Heat melts resolve. Italian ice cream saves.' },
      { name: 'Acai Bowl', url: 'https://www.doordash.com/search/?query=acai%20bowl', message: 'Cool purple power. Acai energizes.' },
      { name: 'Smoothie Bowl', url: 'https://www.grubhub.com/search?searchTerm=smoothie%20bowl', message: 'Frozen fruit art. Refreshment in a bowl.' }
    ]
  }
}

// Music recommendations database
const MUSIC_OPTIONS = {
  rain: [
    { name: 'Blue in Green - Miles Davis', url: 'https://www.youtube.com/watch?v=PoPL7BExSQU', message: 'Rain whispers secrets. Jazz soothes the soul.' },
    { name: 'Clair de Lune - Debussy', url: 'https://www.youtube.com/watch?v=CvFH_6DNRCY', message: 'Raindrops meet piano. Moonlight sonata flows.' },
    { name: 'Rainy Day - Norah Jones', url: 'https://www.youtube.com/watch?v=6GUm5g8SG4o', message: 'Voice like velvet. Rain becomes melody.' }
  ],
  storm: [
    { name: 'Ride of the Valkyries - Wagner', url: 'https://www.youtube.com/watch?v=GGU1P6lBW6Q', message: 'Thunder demands power. Wagner rises.' },
    { name: 'Storm - Vivaldi Four Seasons', url: 'https://www.youtube.com/watch?v=t2VY33VXnzQ', message: 'Baroque fury unleashed. Strings mirror lightning.' },
    { name: 'Thunderstruck - AC/DC', url: 'https://www.youtube.com/watch?v=v2AC41dglnM', message: 'Electric storm within. Rock thunder calls.' }
  ],
  hot: [
    { name: 'Summertime - DJ Jazzy Jeff', url: 'https://www.youtube.com/watch?v=Kr0tTbTbmVA', message: 'Heat calls celebration. Summer anthem plays.' },
    { name: 'Hot Fun in the Summertime - Sly & Family Stone', url: 'https://www.youtube.com/watch?v=FRbCv8GJEw8', message: 'Groove meets sunshine. Funk flows freely.' },
    { name: 'Cruel Summer - Bananarama', url: 'https://www.youtube.com/watch?v=l9ml3nyww80', message: 'Synth-pop perfection. Summer heat intensifies.' }
  ],
  cold: [
    { name: 'Winter - Vivaldi', url: 'https://www.youtube.com/watch?v=nGdFHJXciAQ', message: 'Cold crystallizes beauty. Baroque winter speaks.' },
    { name: 'Hallelujah - Jeff Buckley', url: 'https://www.youtube.com/watch?v=y8AWFf7EAc4', message: 'Voice pierces cold. Sacred sound warms.' },
    { name: 'The Sound of Silence - Simon & Garfunkel', url: 'https://www.youtube.com/watch?v=4fWyzwo1xg0', message: 'Silence speaks volumes. Folk wisdom echoes.' }
  ],
  default: [
    { name: 'Weightless - Marconi Union', url: 'https://www.youtube.com/watch?v=UfcAVejslrU', message: 'Perfect calm achieved. Science meets sound.' },
    { name: 'Clair de Lune - Flight Facilities', url: 'https://www.youtube.com/watch?v=Jcu1AHaTchM', message: 'Electronic moonlight. Modern classical fusion.' },
    { name: 'Intro - The xx', url: 'https://www.youtube.com/watch?v=3gxNW2Ulpwk', message: 'Minimal perfection. Less becomes more.' }
  ]
}

// Movie recommendations database
const MOVIE_OPTIONS = {
  rain: [
    { name: 'Blade Runner 2049', url: 'https://www.youtube.com/watch?v=gCcx85zbxz4', message: 'Rain meets neon. Sci-fi noir perfection.' },
    { name: 'Singing in the Rain', url: 'https://www.youtube.com/watch?v=D1ZYhVpdXbQ', message: 'Rain becomes joy. Classic musical magic.' },
    { name: 'The Shawshank Redemption', url: 'https://www.youtube.com/watch?v=6hB3S9bIaco', message: 'Hope in darkness. Rain washes clean.' }
  ],
  storm: [
    { name: 'The Dark Knight', url: 'https://www.youtube.com/watch?v=EXeTwQWrcwY', message: 'Storm mirrors chaos. Batman rises tonight.' },
    { name: 'Inception', url: 'https://www.youtube.com/watch?v=YoHD9XEInc0', message: 'Mind bends reality. Dreams within storms.' },
    { name: 'Mad Max: Fury Road', url: 'https://www.youtube.com/watch?v=hEJnMQG9ev8', message: 'Chaos unleashed. Desert storm rages.' }
  ],
  hot: [
    { name: 'The Grand Budapest Hotel', url: 'https://www.youtube.com/watch?v=1Fg5iWmQjwk', message: 'Whimsy conquers heat. Pastel perfection.' },
    { name: 'Mamma Mia!', url: 'https://www.youtube.com/watch?v=8dT-4BDYtkw', message: 'Greek island sunshine. ABBA joy erupts.' },
    { name: 'Call Me By Your Name', url: 'https://www.youtube.com/watch?v=Z9AYPxH5NTM', message: 'Italian summer burns. Love blooms slowly.' }
  ],
  cold: [
    { name: 'Eternal Sunshine of the Spotless Mind', url: 'https://www.youtube.com/watch?v=rbhrz1-4hN4', message: 'Cold meets memory. Love transcends erasure.' },
    { name: 'The Secret Life of Walter Mitty', url: 'https://www.youtube.com/watch?v=QD6cy4PBQPI', message: 'Adventure calls. Iceland awaits discovery.' },
    { name: 'Her', url: 'https://www.youtube.com/watch?v=WzV6mXIOVl4', message: 'Digital warmth. Love in isolation.' }
  ],
  default: [
    { name: 'Interstellar', url: 'https://www.youtube.com/watch?v=zSWdZVtXT7E', message: 'Space calls. Time bends for love.' },
    { name: 'Amélie', url: 'https://www.youtube.com/watch?v=HUECWi5pX7o', message: 'Parisian magic. Small joys multiply.' },
    { name: 'Spirited Away', url: 'https://www.youtube.com/watch?v=ByXuk9QqQkk', message: 'Studio Ghibli wonder. Spirits guide the way.' }
  ]
}

// Drink recommendations database
const DRINK_OPTIONS = {
  veryCold: [
    { name: 'Hot Chocolate with Marshmallows', url: 'https://www.ubereats.com/search?q=hot%20chocolate', message: 'Cold hands seek warmth. Cocoa embraces.' },
    { name: 'Irish Coffee', url: 'https://www.doordash.com/search/?query=irish%20coffee', message: 'Whiskey meets coffee. Warmth with a kick.' },
    { name: 'Chai Latte', url: 'https://www.grubhub.com/search?searchTerm=chai%20latte', message: 'Spiced warmth flows. Indian comfort calls.' }
  ],
  cool: [
    { name: 'Earl Grey Tea', url: 'https://www.ubereats.com/search?q=earl%20grey', message: 'Bergamot whispers. British elegance steeps.' },
    { name: 'Cappuccino', url: 'https://www.doordash.com/search/?query=cappuccino', message: 'Foam art perfection. Italian ritual begins.' },
    { name: 'Matcha Latte', url: 'https://www.grubhub.com/search?searchTerm=matcha%20latte', message: 'Green zen energy. Japanese calm flows.' }
  ],
  warm: [
    { name: 'Iced Americano', url: 'https://www.ubereats.com/search?q=iced%20americano', message: 'Bold and cold. Espresso over ice.' },
    { name: 'Cold Brew', url: 'https://www.doordash.com/search/?query=cold%20brew', message: 'Smooth darkness. Slow-steeped perfection.' },
    { name: 'Iced Matcha', url: 'https://www.grubhub.com/search?searchTerm=iced%20matcha', message: 'Green refreshment. Cool zen awakens.' }
  ],
  hot: [
    { name: 'Iced Latte', url: 'https://www.ubereats.com/search?q=iced%20latte', message: 'Milk meets ice. Coffee salvation.' },
    { name: 'Frappuccino', url: 'https://www.doordash.com/search/?query=frappuccino', message: 'Blended escape. Sweet frozen relief.' },
    { name: 'Iced Tea', url: 'https://www.grubhub.com/search?searchTerm=iced%20tea', message: 'Leaves meet ice. Southern refreshment.' }
  ]
}

// Location recommendations database
const LOCATION_OPTIONS = {
  rain: [
    { name: 'Art Museum', search: 'art+museum', message: 'Rain shields treasures. Art galleries call.' },
    { name: 'Bookstore', search: 'bookstore', message: 'Pages turn as rain falls. Stories await.' },
    { name: 'Aquarium', search: 'aquarium', message: 'Water above, water within. Fish swim freely.' }
  ],
  storm: [
    { name: 'Library', search: 'library', message: 'Storm rages outside. Knowledge shelters within.' },
    { name: 'Movie Theater', search: 'movie+theater', message: 'Thunder outside, cinema inside. Escape beckons.' },
    { name: 'Cozy Cafe', search: 'cafe', message: 'Storm demands shelter. Coffee shop warmth.' }
  ],
  hot: [
    { name: 'Park', search: 'park', message: 'Sun beckons adventure. Green spaces call.' },
    { name: 'Beach', search: 'beach', message: 'Heat meets ocean. Sand and waves await.' },
    { name: 'Ice Cream Shop', search: 'ice+cream', message: 'Heat demands sweetness. Frozen treats cool.' }
  ],
  cold: [
    { name: 'Coffee Shop', search: 'coffee+shop', message: 'Cold demands warmth. Cafe culture calls.' },
    { name: 'Indoor Market', search: 'indoor+market', message: 'Shelter from cold. Market treasures await.' },
    { name: 'Spa', search: 'spa', message: 'Cold outside, warmth within. Spa sanctuary.' }
  ],
  default: [
    { name: 'Botanical Garden', search: 'botanical+garden', message: 'Nature curated. Green peace awaits.' },
    { name: 'Historic District', search: 'historic+district', message: 'Time preserved. History walks with you.' },
    { name: 'Local Market', search: 'farmers+market', message: 'Community gathers. Fresh finds await.' }
  ]
}

export const getDeterministicOracleResponse = async (request: OracleRequest): Promise<OracleResponse> => {
  const { question, weather, location, timestamp } = request
  const lowerQuestion = question.toLowerCase()
  
  // Parse time components
  const date = new Date(timestamp)
  const hour = date.getHours()
  const dayOfWeek = date.getDay()
  
  // Determine weather category
  const temp = weather.temperature
  const condition = weather.condition.toLowerCase()
  
  let weatherCategory: 'veryCold' | 'cool' | 'mild' | 'warm' = 'mild'
  if (temp < 5) weatherCategory = 'veryCold'
  else if (temp < 15) weatherCategory = 'cool'
  else if (temp >= 25) weatherCategory = 'warm'
  
  // FOOD LOGIC - Dynamic search
  if (lowerQuestion.includes('eat') || lowerQuestion.includes('food') || lowerQuestion.includes('hungry')) {
    const result = await searchFood(weather, location, hour)
    const message = generateOracleMessage('food', result.name, weather)
    
    return {
      type: 'single',
      cards: [{
        card: CardType.THE_FEAST,
        message,
        actionUrl: result.url
      }]
    }
  }
  
  // MUSIC LOGIC - Dynamic search
  if (lowerQuestion.includes('listen') || lowerQuestion.includes('music') || lowerQuestion.includes('song')) {
    const result = await searchMusic(weather, hour)
    const message = generateOracleMessage('music', result.title, weather)
    
    return {
      type: 'single',
      cards: [{
        card: CardType.THE_SOUND,
        message,
        actionUrl: result.url
      }]
    }
  }
  
  // MOVIE/WATCH LOGIC - Dynamic search
  if (lowerQuestion.includes('watch') || lowerQuestion.includes('movie') || lowerQuestion.includes('show')) {
    const result = await searchMovie(weather, hour)
    const message = generateOracleMessage('movie', result.title, weather)
    
    return {
      type: 'single',
      cards: [{
        card: CardType.THE_VISION,
        message,
        actionUrl: result.url
      }]
    }
  }
  
  // DRINK LOGIC - Dynamic search
  if (lowerQuestion.includes('drink') || lowerQuestion.includes('coffee') || lowerQuestion.includes('tea') || lowerQuestion.includes('sip')) {
    const result = await searchDrink(weather, location, hour)
    const message = generateOracleMessage('drink', result.name, weather)
    
    return {
      type: 'single',
      cards: [{
        card: CardType.THE_CHALICE,
        message,
        actionUrl: result.url
      }]
    }
  }
  
  // LOCATION/GO LOGIC - Dynamic search
  if (lowerQuestion.includes('go') || lowerQuestion.includes('visit') || lowerQuestion.includes('place') || lowerQuestion.includes('where')) {
    const result = await searchPlace(weather, location, hour)
    const message = generateOracleMessage('place', result.name, weather)
    
    return {
      type: 'single',
      cards: [{
        card: CardType.THE_COMPASS,
        message,
        actionUrl: result.url
      }]
    }
  }
  
  // WEAR LOGIC
  if (lowerQuestion.includes('wear') || lowerQuestion.includes('dress') || lowerQuestion.includes('clothes')) {
    let message = ''
    
    if (condition.includes('rain')) {
      message = 'The sky weeps. Layers shield you. Waterproof wisdom.'
    } else if (temp < 10) {
      message = 'Cold commands respect. Bundle deep. Warmth is armor.'
    } else if (temp > 25) {
      message = 'Heat demands freedom. Light fabrics flow. Breathe easy.'
    } else {
      message = 'Balance guides the choice. Layer light. Adapt as needed.'
    }
    
    return {
      type: 'single',
      cards: [{
        card: CardType.THE_GARMENT,
        message
      }]
    }
  }
  
  // VAGUE QUESTIONS - Three card spread with dynamic search
  // Randomly select 3 different cards from all 8 possibilities
  const allCardTypes: CardType[] = [
    CardType.THE_FEAST, CardType.THE_SOUND, CardType.THE_VISION, CardType.THE_CHALICE, 
    CardType.THE_COMPASS, CardType.THE_GARMENT, CardType.THE_WANDERER, CardType.THE_HEARTH
  ]
  
  // Shuffle and pick 3 cards based on timestamp for variety
  const seed = hashString(`${question}-${timestamp}`)
  const shuffled = [...allCardTypes].sort((a, b) => {
    const hashA = hashString(`${a}-${seed}`)
    const hashB = hashString(`${b}-${seed}`)
    return hashA - hashB
  })
  const selectedCards = shuffled.slice(0, 3)
  
  // Generate dynamic content for each selected card
  const cardPromises = selectedCards.map(async (cardType) => {
    switch (cardType) {
      case CardType.THE_FEAST: {
        const result = await searchFood(weather, location, hour)
        return {
          card: cardType,
          message: generateOracleMessage('food', result.name, weather),
          actionUrl: result.url
        }
      }
      case CardType.THE_SOUND: {
        const result = await searchMusic(weather, hour)
        return {
          card: cardType,
          message: generateOracleMessage('music', result.title, weather),
          actionUrl: result.url
        }
      }
      case CardType.THE_VISION: {
        const result = await searchMovie(weather, hour)
        return {
          card: cardType,
          message: generateOracleMessage('movie', result.title, weather),
          actionUrl: result.url
        }
      }
      case CardType.THE_CHALICE: {
        const result = await searchDrink(weather, location, hour)
        return {
          card: cardType,
          message: generateOracleMessage('drink', result.name, weather),
          actionUrl: result.url
        }
      }
      case CardType.THE_COMPASS: {
        const result = await searchPlace(weather, location, hour)
        return {
          card: cardType,
          message: generateOracleMessage('place', result.name, weather),
          actionUrl: result.url
        }
      }
      case CardType.THE_GARMENT: {
        // Search for fashion/outfit recommendations
        let fashionQuery = ''
        if (condition.includes('rain')) {
          const rain = ['rainy day outfit ideas', 'waterproof fashion', 'rain gear style', 'wet weather clothing']
          fashionQuery = `${rain[seed % rain.length]} 2024`
        } else if (condition.includes('snow')) {
          const snow = ['winter snow outfit', 'cold weather fashion', 'snow day style', 'winter layering']
          fashionQuery = `${snow[seed % snow.length]} 2024`
        } else if (temp < 10) {
          const cold = ['cold weather outfit', 'winter fashion', 'layering style', 'cozy winter look']
          fashionQuery = `${cold[seed % cold.length]} 2024`
        } else if (temp > 25) {
          const hot = ['summer outfit ideas', 'hot weather fashion', 'breathable clothing', 'summer style']
          fashionQuery = `${hot[seed % hot.length]} 2024`
        } else {
          const mild = ['spring outfit ideas', 'transitional weather style', 'casual fashion', 'everyday outfit']
          fashionQuery = `${mild[seed % mild.length]} 2024`
        }
        
        // Use Brave search for fashion recommendations
        try {
          const searchResults = await fetch('http://localhost:3001/api/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: fashionQuery, count: 3 })
          })
          
          if (searchResults.ok) {
            const data = await searchResults.json()
            if (data.results && data.results.length > 0) {
              const result = data.results[0]
              const styleName = result.title.split('|')[0].split('-')[0].trim()
              
              return {
                card: cardType,
                message: generateOracleMessage('wear', styleName, weather),
                actionUrl: result.url
              }
            }
          }
        } catch (error) {
          console.error('Fashion search failed:', error)
        }
        
        // Fallback messages with more variety
        const fallbackMessages = []
        if (condition.includes('rain')) {
          fallbackMessages.push(
            'Rain falls. Waterproof layers shield.',
            'Drops descend. Jacket armor protects.',
            'Sky weeps. Umbrella and coat.',
            'Wet weather. Rain boots call.',
            'Drizzle demands. Trench coat style.'
          )
        } else if (temp < 10) {
          fallbackMessages.push(
            'Cold bites deep. Layer thick.',
            'Freeze demands wool. Bundle up.',
            'Winter calls. Thermal protection.',
            'Chill air. Sweater weather.',
            'Cold commands. Coat and scarf.'
          )
        } else if (temp > 25) {
          fallbackMessages.push(
            'Heat blazes. Light fabrics breathe.',
            'Sun scorches. Cotton flows free.',
            'Warmth demands less. Dress light.',
            'Summer heat. Linen calls.',
            'Hot day. Minimal layers.'
          )
        } else {
          fallbackMessages.push(
            'Balance guides. Layer adaptable.',
            'Mild air. Comfortable choices.',
            'Temperate day. Dress easy.',
            'Perfect weather. Casual style.',
            'Moderate temps. Layer light.'
          )
        }
        
        return {
          card: cardType,
          message: fallbackMessages[seed % fallbackMessages.length]
        }
      }
      case CardType.THE_WANDERER: {
        // Search for real activities based on weather
        let activityQuery = ''
        if (condition.includes('rain') || condition.includes('storm')) {
          const indoor = ['indoor activities', 'museums', 'art galleries', 'escape rooms', 'bowling', 'arcade', 'indoor climbing']
          activityQuery = `${indoor[seed % indoor.length]} in ${location.city}`
        } else if (temp > 25) {
          const outdoor = ['outdoor activities', 'hiking trails', 'parks', 'outdoor concerts', 'farmers markets', 'bike trails', 'kayaking']
          activityQuery = `${outdoor[seed % outdoor.length]} in ${location.city}`
        } else if (temp < 10) {
          const winter = ['winter activities', 'ice skating', 'indoor sports', 'winter festivals', 'cozy activities', 'indoor entertainment']
          activityQuery = `${winter[seed % winter.length]} in ${location.city}`
        } else {
          const general = ['things to do', 'local events', 'weekend activities', 'fun activities', 'attractions', 'entertainment']
          activityQuery = `${general[seed % general.length]} in ${location.city}`
        }
        
        // Use Brave search for real activity recommendations
        try {
          const searchResults = await fetch('http://localhost:3001/api/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: activityQuery, count: 3 })
          })
          
          if (searchResults.ok) {
            const data = await searchResults.json()
            if (data.results && data.results.length > 0) {
              const result = data.results[0]
              const activityName = result.title.split('|')[0].split('-')[0].trim()
              const activityUrl = `https://www.google.com/maps/search/${encodeURIComponent(activityName)}+${encodeURIComponent(location.city)}`
              
              return {
                card: cardType,
                message: generateOracleMessage('activity', activityName, weather),
                actionUrl: activityUrl
              }
            }
          }
        } catch (error) {
          console.error('Activity search failed:', error)
        }
        
        // Fallback messages with more variety
        const fallbackMessages = []
        if (condition.includes('rain')) {
          fallbackMessages.push(
            'Rain invites indoor quests. Museums call.',
            'Drops fall. Gallery adventures await.',
            'Wet streets. Arcade games beckon.',
            'Storm outside. Escape room mystery.',
            'Rain taps. Bowling alley thunder.'
          )
        } else if (temp > 25) {
          fallbackMessages.push(
            'Heat invites exploration. Parks await.',
            'Sun blazes. Outdoor adventures call.',
            'Warmth beckons. Walk the trails.',
            'Summer heat. Water activities cool.',
            'Bright day. Bike paths call.'
          )
        } else if (temp < 10) {
          fallbackMessages.push(
            'Cold demands indoor fun. Bowling alley.',
            'Freeze suggests warmth. Indoor climbing.',
            'Winter calls. Ice skating rink.',
            'Chill air. Museum warmth beckons.',
            'Cold day. Cozy cafe adventures.'
          )
        } else {
          fallbackMessages.push(
            'Perfect weather. Explore the city.',
            'Mild day. Wander freely.',
            'Balance reigns. Adventure awaits.',
            'Temperate air. Discovery calls.',
            'Ideal conditions. Roam the streets.'
          )
        }
        
        return {
          card: cardType,
          message: fallbackMessages[seed % fallbackMessages.length]
        }
      }
      case CardType.THE_HEARTH: {
        // Search for cozy home activities and products
        let homeQuery = ''
        if (condition.includes('storm')) {
          const storm = ['cozy storm day activities', 'indoor comfort ideas', 'rainy day home entertainment', 'storm day relaxation']
          homeQuery = `${storm[seed % storm.length]}`
        } else if (condition.includes('rain')) {
          const rain = ['rainy day at home', 'cozy indoor activities', 'relaxing home ideas', 'rainy evening entertainment']
          homeQuery = `${rain[seed % rain.length]}`
        } else if (temp < 10) {
          const cold = ['winter home activities', 'cozy cold day ideas', 'warm indoor relaxation', 'hygge lifestyle']
          homeQuery = `${cold[seed % cold.length]}`
        } else {
          const general = ['relaxing at home', 'self care activities', 'peaceful home time', 'cozy evening ideas']
          homeQuery = `${general[seed % general.length]}`
        }
        
        // Use Brave search for home activity ideas
        try {
          const searchResults = await fetch('http://localhost:3001/api/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: homeQuery, count: 3 })
          })
          
          if (searchResults.ok) {
            const data = await searchResults.json()
            if (data.results && data.results.length > 0) {
              const result = data.results[0]
              const activityName = result.title.split('|')[0].split('-')[0].trim()
              
              return {
                card: cardType,
                message: generateOracleMessage('stay', activityName, weather),
                actionUrl: result.url
              }
            }
          }
        } catch (error) {
          console.error('Home activity search failed:', error)
        }
        
        // Fallback messages with more variety
        const fallbackMessages = []
        if (condition.includes('storm')) {
          fallbackMessages.push(
            'Storm rages. Blanket fort beckons.',
            'Thunder speaks. Cozy inside wins.',
            'Tempest outside. Fireplace within.',
            'Lightning flashes. Candles glow.',
            'Storm howls. Hot cocoa soothes.'
          )
        } else if (condition.includes('rain')) {
          fallbackMessages.push(
            'Rain taps windows. Book and tea.',
            'Drizzle soothes. Candles and comfort.',
            'Wet outside. Warm inside.',
            'Rain falls. Blankets embrace.',
            'Drops descend. Home sanctuary.'
          )
        } else if (temp < 10) {
          fallbackMessages.push(
            'Cold commands rest. Hot cocoa calls.',
            'Freeze suggests home. Blankets embrace.',
            'Winter day. Indoor sanctuary.',
            'Chill air. Fireplace warmth.',
            'Cold outside. Cozy within.'
          )
        } else {
          fallbackMessages.push(
            'Home holds peace today. Rest well.',
            'Sanctuary calls. Recharge within.',
            'Cozy conquers all. Stay in.',
            'Peaceful evening. Home comforts.',
            'Quiet time. Self care beckons.'
          )
        }
        
        return {
          card: cardType,
          message: fallbackMessages[seed % fallbackMessages.length]
        }
      }
      default:
        return {
          card: cardType,
          message: 'The oracle speaks in mysteries.'
        }
    }
  })
  
  const cards = await Promise.all(cardPromises)
  
  return {
    type: 'spread',
    cards
  }
}
