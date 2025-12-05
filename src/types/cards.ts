export enum CardType {
  THE_FEAST = 'THE_FEAST',
  THE_GARMENT = 'THE_GARMENT', 
  THE_SOUND = 'THE_SOUND',
  THE_VISION = 'THE_VISION',
  THE_WANDERER = 'THE_WANDERER',
  THE_COMPASS = 'THE_COMPASS',
  THE_CHALICE = 'THE_CHALICE',
  THE_HEARTH = 'THE_HEARTH',
}

export interface Card {
  type: CardType
  name: string
  domain: string
  keywords: string[]
  image: string
}

export interface CardResponse {
  card: CardType
  message: string
  actionUrl?: string
}