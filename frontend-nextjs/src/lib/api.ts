import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Types
export interface IAQIValue {
  v: number
}

export interface IAQI {
  dew?: IAQIValue
  h?: IAQIValue    // humidity
  no2?: IAQIValue
  o3?: IAQIValue
  p?: IAQIValue    // pressure
  pm10?: IAQIValue
  pm25?: IAQIValue
  t?: IAQIValue    // temperature
  w?: IAQIValue    // wind
  wg?: IAQIValue
}

export interface TimeData {
  s: string
  tz: string
  v: number
  iso: string
}

export interface CityData {
  geo: number[]
  name: string
  url: string
  location?: string
}

export interface WAQIData {
  aqi: number
  idx: number
  attributions: Array<{ url: string; name: string; logo?: string }>
  city: CityData
  dominentpol?: string
  iaqi: IAQI
  time: TimeData
  forecast?: any
}

export interface AirQualityData {
  status: string
  data: WAQIData
}

// User Registration Types
export interface UserRegistration {
  email: string
  password: string
  full_name: string
  phone?: string
  city?: string
}

export interface UserResponse {
  id: string
  email: string
  full_name: string
  phone?: string
  city?: string
  created_at: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
  user: UserResponse
}

// Air Quality API calls
export const fetchAirQualityByCity = async (city: string): Promise<AirQualityData> => {
  const response = await api.get(`/get-city-air-quality/${encodeURIComponent(city)}`)
  return response.data
}

export const fetchAirQualityByGeo = async (lat: number, lon: number): Promise<AirQualityData> => {
  const response = await api.get('/get-city-air-quality/geo', {
    params: { lat, lon }
  })
  return response.data
}

// User API calls
export const registerUser = async (userData: UserRegistration): Promise<UserResponse> => {
  const response = await api.post('/api/users/register', userData)
  return response.data
}

export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const response = await api.post('/api/users/login', credentials)
  return response.data
}

export const getCurrentUser = async (token: string): Promise<UserResponse> => {
  const response = await api.get('/api/users/me', {
    headers: { Authorization: `Bearer ${token}` }
  })
  return response.data
}

// AI Chat Types
export interface ChatMessage {
  role: 'user' | 'model'
  content: string
}

export interface ChatRequest {
  message: string
  air_quality_data?: {
    city?: string
    aqi?: number
    dominant_pollutant?: string
    pm25?: number
    pm10?: number
    temperature?: number
    humidity?: number
    time?: string
  }
  chat_history?: ChatMessage[]
}

export interface ChatResponse {
  response: string
  status: string
}

// AI Chat API calls
export const sendChatMessage = async (request: ChatRequest): Promise<ChatResponse> => {
  const response = await api.post('/api/chat/message', request)
  return response.data
}

export const getHealthAdvice = async (aqi: number, conditions?: string[]): Promise<ChatResponse> => {
  const response = await api.post('/api/chat/health-advice', {
    aqi,
    user_conditions: conditions
  })
  return response.data
}

export const getActivityRecommendation = async (
  aqi: number, 
  activity: string, 
  timeOfDay?: string
): Promise<ChatResponse> => {
  const response = await api.post('/api/chat/activity-recommendation', {
    aqi,
    activity,
    time_of_day: timeOfDay
  })
  return response.data
}

export const explainPollutant = async (pollutant: string): Promise<ChatResponse> => {
  const response = await api.get(`/api/chat/explain/${pollutant}`)
  return response.data
}

export default api
