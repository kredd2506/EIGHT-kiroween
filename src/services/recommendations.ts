import { WeatherData, GeolocationData } from '@/types/weather'

// Generate search keywords based on context
const generateSearchKeywords = (
    category: 'food' | 'music' | 'movie' | 'drink' | 'place',
    weather: WeatherData,
    hour: number
): string[] => {
    const temp = weather.temperature
    const condition = weather.condition.toLowerCase()
    const isBreakfast = hour >= 6 && hour < 11
    const isLunch = hour >= 11 && hour < 15
    const isDinner = hour >= 17 && hour < 22
    const isLateNight = hour >= 22 || hour < 6

    switch (category) {
        case 'food':
            const foodKeywords: string[] = []

            // Temperature-based
            if (temp < 5) foodKeywords.push('hot soup', 'ramen', 'stew', 'hot pot')
            else if (temp < 15) foodKeywords.push('pasta', 'pizza', 'burger', 'sandwich')
            else if (temp < 25) foodKeywords.push('salad', 'wrap', 'bowl', 'sushi')
            else foodKeywords.push('ice cream', 'smoothie', 'poke', 'cold noodles')

            // Weather-based
            if (condition.includes('rain')) foodKeywords.push('comfort food', 'mac and cheese', 'grilled cheese')
            if (condition.includes('snow')) foodKeywords.push('hot chocolate', 'fondue', 'chili')

            // Time-based
            if (isBreakfast) foodKeywords.push('breakfast', 'brunch', 'pancakes', 'eggs')
            if (isLunch) foodKeywords.push('lunch', 'quick meal', 'takeout')
            if (isDinner) foodKeywords.push('dinner', 'restaurant', 'fine dining')
            if (isLateNight) foodKeywords.push('late night', 'snack', 'delivery')

            return foodKeywords

        case 'music':
            const musicKeywords: string[] = []

            if (condition.includes('rain')) musicKeywords.push('rainy day music', 'jazz', 'lo-fi')
            else if (condition.includes('storm')) musicKeywords.push('epic music', 'classical', 'rock')
            else if (temp > 25) musicKeywords.push('summer music', 'upbeat', 'dance')
            else if (temp < 10) musicKeywords.push('cozy music', 'acoustic', 'indie')
            else musicKeywords.push('chill music', 'ambient', 'electronic')

            if (hour >= 6 && hour < 12) musicKeywords.push('morning music', 'energetic')
            else if (hour >= 12 && hour < 18) musicKeywords.push('afternoon music', 'focus')
            else musicKeywords.push('evening music', 'relaxing')

            return musicKeywords

        case 'movie':
            const movieKeywords: string[] = []

            if (condition.includes('rain')) movieKeywords.push('cozy movie', 'mystery', 'drama')
            else if (condition.includes('storm')) movieKeywords.push('thriller', 'action', 'suspense')
            else if (temp > 25) movieKeywords.push('comedy', 'adventure', 'feel-good')
            else if (temp < 10) movieKeywords.push('romance', 'indie', 'heartwarming')
            else movieKeywords.push('drama', 'documentary', 'award-winning')

            return movieKeywords

        case 'drink':
            const drinkKeywords: string[] = []

            if (temp < 10) drinkKeywords.push('hot coffee', 'tea', 'hot chocolate', 'latte')
            else if (temp < 20) drinkKeywords.push('cappuccino', 'americano', 'espresso')
            else drinkKeywords.push('iced coffee', 'cold brew', 'iced tea', 'smoothie')

            if (condition.includes('rain')) drinkKeywords.push('warm drink', 'comfort beverage')

            return drinkKeywords

        case 'place':
            const placeKeywords: string[] = []

            if (condition.includes('rain') || condition.includes('storm')) {
                placeKeywords.push('museum', 'library', 'indoor market', 'mall', 'cafe')
            } else if (temp > 25) {
                placeKeywords.push('park', 'beach', 'outdoor market', 'garden', 'lake')
            } else if (temp < 10) {
                placeKeywords.push('coffee shop', 'bookstore', 'spa', 'indoor attraction')
            } else {
                placeKeywords.push('art gallery', 'historic site', 'shopping district', 'restaurant')
            }

            return placeKeywords

        default:
            return []
    }
}

// YouTube Music Search - Enhanced with specific tracks
export const searchMusic = async (weather: WeatherData, hour: number): Promise<{ title: string; url: string }> => {
    const temp = weather.temperature
    const condition = weather.condition.toLowerCase()
    
    const seed = `${Math.floor(temp)}-${condition}-${hour}-${new Date().getDate()}`
    const hash = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    
    const musicOptions: { title: string; url: string }[] = []
    
    if (condition.includes('rain')) {
        musicOptions.push(
            { title: 'Blue in Green - Miles Davis', url: 'https://www.youtube.com/watch?v=PoPL7BExSQU' },
            { title: 'Clair de Lune - Debussy', url: 'https://www.youtube.com/watch?v=CvFH_6DNRCY' },
            { title: 'Rainy Days and Mondays - The Carpenters', url: 'https://www.youtube.com/watch?v=PjFoQxjgbrs' },
            { title: 'November Rain - Guns N\' Roses', url: 'https://www.youtube.com/watch?v=8SbUC-UaAxE' }
        )
    } else if (condition.includes('storm')) {
        musicOptions.push(
            { title: 'Ride of the Valkyries - Wagner', url: 'https://www.youtube.com/watch?v=GGU1P6lBW6Q' },
            { title: 'Thunderstruck - AC/DC', url: 'https://www.youtube.com/watch?v=v2AC41dglnM' },
            { title: 'Storm - Vivaldi', url: 'https://www.youtube.com/watch?v=t2VY33VXnzQ' }
        )
    } else if (temp > 25) {
        musicOptions.push(
            { title: 'Summertime - DJ Jazzy Jeff', url: 'https://www.youtube.com/watch?v=Kr0tTbTbmVA' },
            { title: 'Hot Fun in the Summertime - Sly Stone', url: 'https://www.youtube.com/watch?v=FRbCv8GJEw8' },
            { title: 'Walking on Sunshine - Katrina', url: 'https://www.youtube.com/watch?v=iPUmE-tne5U' },
            { title: 'Good Vibrations - Beach Boys', url: 'https://www.youtube.com/watch?v=Eab_beh07HU' }
        )
    } else if (temp < 10) {
        musicOptions.push(
            { title: 'Winter - Vivaldi', url: 'https://www.youtube.com/watch?v=nGdFHJXciAQ' },
            { title: 'Hallelujah - Jeff Buckley', url: 'https://www.youtube.com/watch?v=y8AWFf7EAc4' },
            { title: 'The Sound of Silence - Simon & Garfunkel', url: 'https://www.youtube.com/watch?v=4fWyzwo1xg0' }
        )
    } else {
        musicOptions.push(
            { title: 'Weightless - Marconi Union', url: 'https://www.youtube.com/watch?v=UfcAVejslrU' },
            { title: 'Intro - The xx', url: 'https://www.youtube.com/watch?v=3gxNW2Ulpwk' },
            { title: 'Teardrop - Massive Attack', url: 'https://www.youtube.com/watch?v=u7K72X4eo_s' },
            { title: 'Breathe - Télépopmusik', url: 'https://www.youtube.com/watch?v=vyut3GyQtn0' }
        )
    }
    
    return musicOptions[hash % musicOptions.length]
}

// YouTube Movie/Show Search - Enhanced with specific movies
export const searchMovie = async (weather: WeatherData, hour: number): Promise<{ title: string; url: string }> => {
    const temp = weather.temperature
    const condition = weather.condition.toLowerCase()
    
    const seed = `${Math.floor(temp)}-${condition}-${hour}-${new Date().getDate()}`
    const hash = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    
    const movieOptions: { title: string; url: string }[] = []
    
    if (condition.includes('rain')) {
        movieOptions.push(
            { title: 'Blade Runner 2049', url: 'https://www.youtube.com/watch?v=gCcx85zbxz4' },
            { title: 'Singing in the Rain', url: 'https://www.youtube.com/watch?v=D1ZYhVpdXbQ' },
            { title: 'The Shawshank Redemption', url: 'https://www.youtube.com/watch?v=6hB3S9bIaco' },
            { title: 'Amélie', url: 'https://www.youtube.com/watch?v=HUECWi5pX7o' }
        )
    } else if (condition.includes('storm')) {
        movieOptions.push(
            { title: 'The Dark Knight', url: 'https://www.youtube.com/watch?v=EXeTwQWrcwY' },
            { title: 'Inception', url: 'https://www.youtube.com/watch?v=YoHD9XEInc0' },
            { title: 'Mad Max: Fury Road', url: 'https://www.youtube.com/watch?v=hEJnMQG9ev8' },
            { title: 'Twister', url: 'https://www.youtube.com/watch?v=2nRzwKSZ04E' }
        )
    } else if (temp > 25) {
        movieOptions.push(
            { title: 'The Grand Budapest Hotel', url: 'https://www.youtube.com/watch?v=1Fg5iWmQjwk' },
            { title: 'Mamma Mia!', url: 'https://www.youtube.com/watch?v=8dT-4BDYtkw' },
            { title: 'Call Me By Your Name', url: 'https://www.youtube.com/watch?v=Z9AYPxH5NTM' },
            { title: 'La La Land', url: 'https://www.youtube.com/watch?v=0pdqf4P9MB8' }
        )
    } else if (temp < 10) {
        movieOptions.push(
            { title: 'Eternal Sunshine', url: 'https://www.youtube.com/watch?v=rbhrz1-4hN4' },
            { title: 'The Secret Life of Walter Mitty', url: 'https://www.youtube.com/watch?v=QD6cy4PBQPI' },
            { title: 'Her', url: 'https://www.youtube.com/watch?v=WzV6mXIOVl4' },
            { title: 'Frozen', url: 'https://www.youtube.com/watch?v=TbQm5doF_Uc' }
        )
    } else {
        movieOptions.push(
            { title: 'Interstellar', url: 'https://www.youtube.com/watch?v=zSWdZVtXT7E' },
            { title: 'Spirited Away', url: 'https://www.youtube.com/watch?v=ByXuk9QqQkk' },
            { title: 'Parasite', url: 'https://www.youtube.com/watch?v=5xH0HfJHsaY' },
            { title: 'Everything Everywhere All at Once', url: 'https://www.youtube.com/watch?v=wxN1T1uxQ2g' }
        )
    }
    
    return movieOptions[hash % movieOptions.length]
}

// Food Delivery Search - Enhanced with more variety
export const searchFood = async (weather: WeatherData, location: GeolocationData, hour: number): Promise<{ name: string; url: string }> => {
    const temp = weather.temperature
    const condition = weather.condition.toLowerCase()
    const isBreakfast = hour >= 6 && hour < 11
    const isLunch = hour >= 11 && hour < 15
    const isDinner = hour >= 17 && hour < 22
    
    // Create a deterministic but varied seed based on location, weather, and time
    const seed = `${location.city}-${Math.floor(temp)}-${condition}-${hour}-${new Date().getDate()}`
    const hash = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    
    // Expanded food database with specific restaurants/dishes
    const foodOptions: { name: string; query: string }[] = []
    
    // Temperature-based options
    if (temp < 5) {
        foodOptions.push(
            { name: 'Tonkotsu Ramen', query: 'ramen' },
            { name: 'Pho Bo', query: 'pho' },
            { name: 'French Onion Soup', query: 'french+onion+soup' },
            { name: 'Hot Pot', query: 'hot+pot' },
            { name: 'Beef Stew', query: 'beef+stew' },
            { name: 'Chicken Noodle Soup', query: 'chicken+soup' }
        )
    } else if (temp < 15) {
        foodOptions.push(
            { name: 'Margherita Pizza', query: 'pizza' },
            { name: 'Pasta Carbonara', query: 'carbonara' },
            { name: 'Cheeseburger & Fries', query: 'burger' },
            { name: 'Chicken Tikka Masala', query: 'tikka+masala' },
            { name: 'Pad Thai', query: 'pad+thai' },
            { name: 'Bibimbap', query: 'bibimbap' }
        )
    } else if (temp < 25) {
        foodOptions.push(
            { name: 'Poke Bowl', query: 'poke+bowl' },
            { name: 'Greek Salad', query: 'greek+salad' },
            { name: 'Sushi Platter', query: 'sushi' },
            { name: 'Banh Mi', query: 'banh+mi' },
            { name: 'Falafel Wrap', query: 'falafel' },
            { name: 'Caesar Salad', query: 'caesar+salad' }
        )
    } else {
        foodOptions.push(
            { name: 'Acai Bowl', query: 'acai+bowl' },
            { name: 'Cold Soba Noodles', query: 'cold+soba' },
            { name: 'Gazpacho', query: 'gazpacho' },
            { name: 'Caprese Salad', query: 'caprese' },
            { name: 'Ceviche', query: 'ceviche' },
            { name: 'Watermelon Salad', query: 'watermelon+salad' }
        )
    }
    
    // Weather-specific additions
    if (condition.includes('rain')) {
        foodOptions.push(
            { name: 'Mac & Cheese', query: 'mac+and+cheese' },
            { name: 'Grilled Cheese', query: 'grilled+cheese' },
            { name: 'Chicken Pot Pie', query: 'pot+pie' }
        )
    }
    
    // Time-specific additions
    if (isBreakfast) {
        foodOptions.push(
            { name: 'Avocado Toast', query: 'avocado+toast' },
            { name: 'Eggs Benedict', query: 'eggs+benedict' },
            { name: 'Pancakes', query: 'pancakes' },
            { name: 'Breakfast Burrito', query: 'breakfast+burrito' }
        )
    } else if (isDinner) {
        foodOptions.push(
            { name: 'Steak Frites', query: 'steak' },
            { name: 'Salmon Teriyaki', query: 'salmon+teriyaki' },
            { name: 'Lamb Curry', query: 'lamb+curry' }
        )
    }
    
    // Select based on deterministic hash
    const selectedFood = foodOptions[hash % foodOptions.length]
    
    // Rotate between delivery services
    const services = [
        { name: 'UberEats', url: `https://www.ubereats.com/search?q=${encodeURIComponent(selectedFood.query)}` },
        { name: 'DoorDash', url: `https://www.doordash.com/search/?query=${encodeURIComponent(selectedFood.query)}` },
        { name: 'Grubhub', url: `https://www.grubhub.com/search?searchTerm=${encodeURIComponent(selectedFood.query)}` }
    ]
    
    const service = services[hash % services.length]
    
    return {
        name: selectedFood.name,
        url: service.url
    }
}

// Drink Search
export const searchDrink = async (weather: WeatherData, location: GeolocationData, hour: number): Promise<{ name: string; url: string }> => {
    const keywords = generateSearchKeywords('drink', weather, hour)
    const searchTerm = keywords[Math.floor(Math.random() * keywords.length)]

    const services = [
        { url: `https://www.ubereats.com/search?q=${encodeURIComponent(searchTerm)}` },
        { url: `https://www.doordash.com/search/?query=${encodeURIComponent(searchTerm)}` }
    ]

    const service = services[Math.floor(Math.random() * services.length)]

    return {
        name: searchTerm.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        url: service.url
    }
}

// Location Search
export const searchPlace = async (weather: WeatherData, location: GeolocationData, hour: number): Promise<{ name: string; url: string }> => {
    const keywords = generateSearchKeywords('place', weather, hour)
    const searchTerm = keywords[Math.floor(Math.random() * keywords.length)]

    return {
        name: searchTerm.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        url: `https://www.google.com/maps/search/${encodeURIComponent(searchTerm)}+near+${encodeURIComponent(location.city)}`
    }
}

// Generate mystical oracle message
export const generateOracleMessage = (
    category: 'food' | 'music' | 'movie' | 'drink' | 'place' | 'wear' | 'activity' | 'stay',
    itemName: string,
    weather: WeatherData
): string => {
    const temp = weather.temperature
    const condition = weather.condition.toLowerCase()

    // Weather metaphors
    const weatherMetaphors: Record<string, string[]> = {
        rain: ['Rain whispers', 'Drops fall', 'The sky weeps', 'Water descends'],
        storm: ['Thunder speaks', 'Lightning strikes', 'Storm rages', 'Tempest calls'],
        snow: ['Snow falls', 'White silence', 'Winter blankets', 'Frost descends'],
        clear: ['Sun blazes', 'Sky opens', 'Light pours', 'Clarity reigns'],
        cloud: ['Gray veils', 'Clouds gather', 'Mist lingers', 'Overcast calls']
    }

    const tempPhrases: Record<string, string[]> = {
        cold: ['Cold bites', 'Freeze demands', 'Chill commands', 'Winter calls'],
        cool: ['Cool air', 'Crisp breeze', 'Gentle cold', 'Mild chill'],
        warm: ['Warmth beckons', 'Heat rises', 'Sun demands', 'Temperature climbs'],
        hot: ['Heat oppresses', 'Blaze intensifies', 'Fire calls', 'Scorching sun']
    }

    // Get weather metaphor
    let weatherPhrase = 'The moment calls'
    for (const [key, phrases] of Object.entries(weatherMetaphors)) {
        if (condition.includes(key)) {
            weatherPhrase = phrases[Math.floor(Math.random() * phrases.length)]
            break
        }
    }

    // Get temperature phrase
    let tempPhrase = ''
    if (temp < 5) tempPhrase = tempPhrases.cold[Math.floor(Math.random() * tempPhrases.cold.length)]
    else if (temp < 15) tempPhrase = tempPhrases.cool[Math.floor(Math.random() * tempPhrases.cool.length)]
    else if (temp < 25) tempPhrase = tempPhrases.warm[Math.floor(Math.random() * tempPhrases.warm.length)]
    else tempPhrase = tempPhrases.hot[Math.floor(Math.random() * tempPhrases.hot.length)]

    // Action verbs by category
    const actions: Record<string, string[]> = {
        food: ['awaits', 'calls', 'beckons', 'summons', 'demands'],
        music: ['plays', 'echoes', 'resonates', 'flows', 'sings'],
        movie: ['unfolds', 'reveals', 'shows', 'displays', 'presents'],
        drink: ['refreshes', 'warms', 'soothes', 'revives', 'awakens'],
        place: ['welcomes', 'invites', 'shelters', 'holds', 'embraces'],
        wear: ['protects', 'shields', 'wraps', 'adorns', 'guards'],
        activity: ['awaits', 'beckons', 'calls', 'invites', 'summons'],
        stay: ['comforts', 'embraces', 'shelters', 'holds', 'soothes']
    }

    const action = actions[category][Math.floor(Math.random() * actions[category].length)]

    // Combine into mystical message
    const messages = [
        `${weatherPhrase}. ${itemName} ${action}.`,
        `${tempPhrase}. ${itemName} ${action}.`,
        `${weatherPhrase}. Seek ${itemName.toLowerCase()}.`,
        `${itemName} ${action}. ${tempPhrase}.`
    ]

    return messages[Math.floor(Math.random() * messages.length)]
}
