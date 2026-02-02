export interface AQILevel {
  min: number
  max: number
  label: string
  labelVi: string
  color: string
  bgColor: string
  textColor: string
}

export const AQI_LEVELS: AQILevel[] = [
  {
    min: 0,
    max: 50,
    label: 'Good',
    labelVi: 'Satisfactory',
    color: '#22c55e',
    bgColor: 'bg-green-500',
    textColor: 'text-green-500'
  },
  {
    min: 51,
    max: 100,
    label: 'Moderate',
    labelVi: 'Acceptable',
    color: '#eab308',
    bgColor: 'bg-yellow-500',
    textColor: 'text-yellow-500'
  },
  {
    min: 101,
    max: 150,
    label: 'Unhealthy for Sensitive Groups',
    labelVi: 'Sensitive groups at risk',
    color: '#f97316',
    bgColor: 'bg-orange-500',
    textColor: 'text-orange-500'
  },
  {
    min: 151,
    max: 200,
    label: 'Unhealthy',
    labelVi: 'Health effects possible',
    color: '#ef4444',
    bgColor: 'bg-red-500',
    textColor: 'text-red-500'
  },
  {
    min: 201,
    max: 300,
    label: 'Very Unhealthy',
    labelVi: 'Health alert',
    color: '#a855f7',
    bgColor: 'bg-purple-500',
    textColor: 'text-purple-500'
  },
  {
    min: 301,
    max: 500,
    label: 'Hazardous',
    labelVi: 'Health emergency',
    color: '#7c2d12',
    bgColor: 'bg-rose-900',
    textColor: 'text-rose-900'
  }
]

export function getAQILevel(aqi: number): AQILevel {
  for (const level of AQI_LEVELS) {
    if (aqi >= level.min && aqi <= level.max) {
      return level
    }
  }
  // Default to hazardous if above 500
  return AQI_LEVELS[AQI_LEVELS.length - 1]
}

export function getAQIColor(aqi: number): string {
  return getAQILevel(aqi).color
}

export function getAQIGradient(aqi: number): string {
  if (aqi <= 50) return 'bg-gradient-to-br from-green-400 to-emerald-600'
  if (aqi <= 100) return 'bg-gradient-to-br from-yellow-400 to-amber-600'
  if (aqi <= 150) return 'bg-gradient-to-br from-orange-400 to-orange-600'
  if (aqi <= 200) return 'bg-gradient-to-br from-red-400 to-red-600'
  if (aqi <= 300) return 'bg-gradient-to-br from-purple-400 to-purple-700'
  return 'bg-gradient-to-br from-rose-700 to-rose-900'
}

export function getHealthAdvice(aqi: number): string {
  if (aqi <= 50) {
    return 'Air quality is satisfactory. You can freely enjoy outdoor activities.'
  }
  if (aqi <= 100) {
    return 'Air quality is acceptable. Sensitive individuals should limit prolonged outdoor exertion.'
  }
  if (aqi <= 150) {
    return 'People with respiratory or heart conditions, elderly, and children should limit outdoor activity.'
  }
  if (aqi <= 200) {
    return 'Everyone should reduce outdoor activity. Wear a mask when going outside.'
  }
  if (aqi <= 300) {
    return 'Health alert: Everyone may experience serious health effects. Avoid going outside.'
  }
  return 'Emergency conditions: The entire population is at risk. Stay indoors, close windows.'
}

export function getPollutantName(code: string): string {
  const names: Record<string, string> = {
    pm25: 'PM2.5 (Fine Particulate Matter)',
    pm10: 'PM10 (Coarse Particulate Matter)',
    o3: 'O₃ (Ozone)',
    no2: 'NO₂ (Nitrogen Dioxide)',
    so2: 'SO₂ (Sulfur Dioxide)',
    co: 'CO (Carbon Monoxide)'
  }
  return names[code] || code.toUpperCase()
}

export function formatAQIValue(value: number | undefined, decimals: number = 1): string {
  if (value === undefined || value === null) return 'N/A'
  return value.toFixed(decimals)
}
