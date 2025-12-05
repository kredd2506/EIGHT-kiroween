import { Card, CardType } from '@/types/cards'

export const CARDS: Record<CardType, Card> = {
  [CardType.THE_FEAST]: {
    type: CardType.THE_FEAST,
    name: 'The Feast',
    domain: 'EAT',
    keywords: ['hungry', 'eat', 'food', 'dinner', 'lunch', 'breakfast', 'meal'],
    image: '/assets/cards/EAT.jpeg'
  },
  [CardType.THE_GARMENT]: {
    type: CardType.THE_GARMENT,
    name: 'The Garment', 
    domain: 'WEAR',
    keywords: ['wear', 'dress', 'outfit', 'clothes', 'clothing', 'fashion'],
    image: '/assets/cards/WEAR.jpeg'
  },
  [CardType.THE_SOUND]: {
    type: CardType.THE_SOUND,
    name: 'The Sound',
    domain: 'LISTEN', 
    keywords: ['listen', 'music', 'podcast', 'playlist', 'audio', 'sound'],
    image: '/assets/cards/LISTEN.jpeg'
  },
  [CardType.THE_VISION]: {
    type: CardType.THE_VISION,
    name: 'The Vision',
    domain: 'WATCH',
    keywords: ['watch', 'movie', 'show', 'netflix', 'tv', 'film', 'video'],
    image: '/assets/cards/WATCH.jpeg'
  },
  [CardType.THE_WANDERER]: {
    type: CardType.THE_WANDERER,
    name: 'The Wanderer',
    domain: 'DO',
    keywords: ['do', 'bored', 'activity', 'fun', 'adventure', 'explore'],
    image: '/assets/cards/DO.jpeg'
  },
  [CardType.THE_COMPASS]: {
    type: CardType.THE_COMPASS,
    name: 'The Compass',
    domain: 'GO',
    keywords: ['go', 'visit', 'place', 'where', 'location', 'travel'],
    image: '/assets/cards/GO.jpeg'
  },
  [CardType.THE_CHALICE]: {
    type: CardType.THE_CHALICE,
    name: 'The Chalice',
    domain: 'SIP',
    keywords: ['drink', 'coffee', 'tea', 'cocktail', 'beverage', 'sip'],
    image: '/assets/cards/SIP.jpeg'
  },
  [CardType.THE_HEARTH]: {
    type: CardType.THE_HEARTH,
    name: 'The Hearth',
    domain: 'STAY',
    keywords: ['stay', 'home', 'inside', 'cozy', 'comfort', 'relax'],
    image: '/assets/cards/STAY.jpeg'
  }
}