export interface QueryRequest {
  question: string
}

export interface QueryResponse {
  question: string
  sql: string
  results: Track[] |  Record<string, unknown>[]
  error?: string
}

export interface ChartData {
  name: string
  value: number
}

export interface Track {
  track_id: string
  track_name: string
  artists: string
  album_name: string
  popularity: number
  duration_s: number
  explicit: number
  danceability: number
  energy: number
  key: number
  loudness: number
  mode: number
  speechiness: number
  acousticness: number
  instrumentalness: number
  liveness: number
  valence: number
  tempo: number
  time_signature: number
  track_genre: string
}

export type QueryStatus = "idle" | "loading" | "success" | "error"