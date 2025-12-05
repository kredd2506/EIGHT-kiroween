export interface WeatherData {
  condition: string
  temperature: number
  description: string
  humidity: number
  windSpeed: number
  city: string
  country: string
}

export interface GeolocationData {
  latitude: number
  longitude: number
  city: string
  country: string
}