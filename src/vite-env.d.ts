/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OPENWEATHER_API_KEY: string
  readonly VITE_CLAUDE_API_KEY: string
  readonly VITE_BRAVE_API_KEY: string
  readonly VITE_GOOGLE_PLACES_API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
