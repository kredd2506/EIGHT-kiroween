import { CardResponse } from './cards'
import { WeatherData, GeolocationData } from './weather'

export interface OracleRequest {
  question: string
  weather: WeatherData
  location: GeolocationData
  timestamp: string
}

export interface OracleResponse {
  type: 'single' | 'spread'
  cards: CardResponse[]
}

export enum AppState {
  IDLE = 'IDLE',
  LISTENING = 'LISTENING', 
  SHAKING = 'SHAKING',
  REVEALING = 'REVEALING',
}