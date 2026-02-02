interface PollutantCardProps {
  name: string
  value: number
  unit: string
  icon: React.ReactNode
  description: string
  color: 'emerald' | 'sky' | 'coral' | 'blue' | 'purple' | 'teal'
  aqiLevel?: number
}

// Get border accent color based on AQI level
const getAQIAccentColor = (aqi: number) => {
  if (aqi <= 50) return 'border-l-green-500'
  if (aqi <= 100) return 'border-l-yellow-500'
  if (aqi <= 150) return 'border-l-orange-500'
  if (aqi <= 200) return 'border-l-red-500'
  if (aqi <= 300) return 'border-l-purple-500'
  return 'border-l-rose-800'
}

const colorVariants = {
  emerald: {
    bg: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
    light: 'bg-emerald-50',
    text: 'text-emerald-600',
    border: 'border-emerald-200'
  },
  sky: {
    bg: 'bg-gradient-to-br from-sky-400 to-sky-600',
    light: 'bg-sky-50',
    text: 'text-sky-600',
    border: 'border-sky-200'
  },
  coral: {
    bg: 'bg-gradient-to-br from-orange-400 to-orange-600',
    light: 'bg-orange-50',
    text: 'text-orange-600',
    border: 'border-orange-200'
  },
  blue: {
    bg: 'bg-gradient-to-br from-blue-400 to-blue-600',
    light: 'bg-blue-50',
    text: 'text-blue-600',
    border: 'border-blue-200'
  },
  purple: {
    bg: 'bg-gradient-to-br from-purple-400 to-purple-600',
    light: 'bg-purple-50',
    text: 'text-purple-600',
    border: 'border-purple-200'
  },
  teal: {
    bg: 'bg-gradient-to-br from-teal-400 to-teal-600',
    light: 'bg-teal-50',
    text: 'text-teal-600',
    border: 'border-teal-200'
  }
}

export default function PollutantCard({ name, value, unit, icon, description, color, aqiLevel }: PollutantCardProps) {
  const colors = colorVariants[color]
  const aqiAccent = aqiLevel !== undefined ? getAQIAccentColor(aqiLevel) : ''

  return (
    <div className={`
      ${colors.light} border ${colors.border} rounded-2xl p-5 
      card-hover transition-all duration-300
      ${aqiLevel !== undefined ? `border-l-4 ${aqiAccent}` : ''}
    `}>
      <div className="flex items-start justify-between mb-3">
        <div className={`${colors.bg} p-3 rounded-xl text-white shadow-lg`}>
          {icon}
        </div>
        <span className="text-xs text-gray-400 uppercase tracking-wider">{description}</span>
      </div>
      <div className="mt-4">
        <p className="text-sm text-gray-500 mb-1">{name}</p>
        <div className="flex items-baseline gap-1">
          <span className={`text-3xl font-bold ${colors.text}`}>
            {typeof value === 'number' ? value.toFixed(1) : value}
          </span>
          <span className="text-gray-400 text-sm">{unit}</span>
        </div>
      </div>
    </div>
  )
}
