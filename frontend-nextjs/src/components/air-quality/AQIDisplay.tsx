'use client'

import { useState, useEffect } from 'react'
import { AlertCircle, Heart, Shield, Activity, Loader2, Sparkles, Wind, Users, Baby, PersonStanding } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { getAQILevel } from '@/lib/aqi-utils'
import { getHealthAdvice } from '@/lib/api'

interface AQIDisplayProps {
  aqi: number
  dominantPollutant: string
  cityName: string
}

// Dynamic color classes based on AQI level
const getAQIColors = (aqi: number) => {
  if (aqi <= 50) {
    return {
      gradient: 'bg-gradient-to-br from-green-400 to-emerald-600',
      bg: 'bg-green-500',
      bgLight: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-700',
      textLight: 'text-green-600',
      ring: 'ring-green-500/30',
      shadow: 'shadow-green-500/20',
    }
  }
  if (aqi <= 100) {
    return {
      gradient: 'bg-gradient-to-br from-yellow-400 to-amber-500',
      bg: 'bg-yellow-500',
      bgLight: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-700',
      textLight: 'text-yellow-600',
      ring: 'ring-yellow-500/30',
      shadow: 'shadow-yellow-500/20',
    }
  }
  if (aqi <= 150) {
    return {
      gradient: 'bg-gradient-to-br from-orange-400 to-orange-600',
      bg: 'bg-orange-500',
      bgLight: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-700',
      textLight: 'text-orange-600',
      ring: 'ring-orange-500/30',
      shadow: 'shadow-orange-500/20',
    }
  }
  if (aqi <= 200) {
    return {
      gradient: 'bg-gradient-to-br from-red-400 to-red-600',
      bg: 'bg-red-500',
      bgLight: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-700',
      textLight: 'text-red-600',
      ring: 'ring-red-500/30',
      shadow: 'shadow-red-500/20',
    }
  }
  if (aqi <= 300) {
    return {
      gradient: 'bg-gradient-to-br from-purple-500 to-purple-700',
      bg: 'bg-purple-500',
      bgLight: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-700',
      textLight: 'text-purple-600',
      ring: 'ring-purple-500/30',
      shadow: 'shadow-purple-500/20',
    }
  }
  return {
    gradient: 'bg-gradient-to-br from-rose-700 to-rose-900',
    bg: 'bg-rose-800',
    bgLight: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-800',
    textLight: 'text-rose-700',
    ring: 'ring-rose-500/30',
    shadow: 'shadow-rose-500/20',
  }
}

export default function AQIDisplay({ aqi, dominantPollutant, cityName }: AQIDisplayProps) {
  const [aiAdvice, setAiAdvice] = useState<string | null>(null)
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(true)
  const level = getAQILevel(aqi)
  const colors = getAQIColors(aqi)

  useEffect(() => {
    const fetchAIAdvice = async () => {
      setIsLoadingAdvice(true)
      try {
        const response = await getHealthAdvice(aqi)
        setAiAdvice(response.response)
      } catch (error) {
        console.error('Failed to fetch AI advice:', error)
        setAiAdvice(null)
      } finally {
        setIsLoadingAdvice(false)
      }
    }

    fetchAIAdvice()
  }, [aqi])

  // Get activity recommendations based on AQI
  const getActivityStatus = () => {
    if (aqi <= 50) return { outdoor: 'Safe', exercise: 'Recommended', windows: 'Open' }
    if (aqi <= 100) return { outdoor: 'Generally Safe', exercise: 'Moderate', windows: 'Open' }
    if (aqi <= 150) return { outdoor: 'Limit for Sensitive', exercise: 'Reduce Intensity', windows: 'Limited' }
    if (aqi <= 200) return { outdoor: 'Reduce Exposure', exercise: 'Indoor Only', windows: 'Closed' }
    if (aqi <= 300) return { outdoor: 'Avoid', exercise: 'Avoid', windows: 'Sealed' }
    return { outdoor: 'Stay Indoor', exercise: 'Avoid All', windows: 'Sealed + Purifier' }
  }

  const activityStatus = getActivityStatus()

  return (
    <div className="space-y-6">
      {/* Main AQI Card */}
      <div className={`${colors.gradient} rounded-3xl p-8 shadow-2xl text-white relative overflow-hidden`}>
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          {/* AQI Number and Level */}
          <div className="text-center mb-8">
            <p className="text-white/80 text-lg mb-2">Air Quality Index</p>
            <div className="flex items-center justify-center gap-6">
              <span className="text-8xl md:text-9xl font-bold drop-shadow-lg">{aqi}</span>
              <div className="text-left">
                <p className="text-3xl font-bold">{level.label}</p>
                <p className="text-white/80 text-lg">{level.labelVi}</p>
              </div>
            </div>
          </div>

          {/* Quick Status Cards */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 text-center">
              <Activity className="w-6 h-6 mx-auto mb-2" />
              <p className="text-xs text-white/70">Outdoor Activity</p>
              <p className="font-semibold text-sm">{activityStatus.outdoor}</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 text-center">
              <PersonStanding className="w-6 h-6 mx-auto mb-2" />
              <p className="text-xs text-white/70">Exercise</p>
              <p className="font-semibold text-sm">{activityStatus.exercise}</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 text-center">
              <Wind className="w-6 h-6 mx-auto mb-2" />
              <p className="text-xs text-white/70">Windows</p>
              <p className="font-semibold text-sm">{activityStatus.windows}</p>
            </div>
          </div>

          {/* Dominant Pollutant */}
          <div className="flex justify-center">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">Dominant Pollutant: <strong className="uppercase">{dominantPollutant}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Health Recommendations Card */}
      <div className={`${colors.bgLight} ${colors.border} border-2 rounded-3xl p-6 shadow-xl`}>
        <div className="flex items-center gap-3 mb-4">
          <div className={`${colors.bg} p-2 rounded-xl`}>
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className={`text-xl font-bold ${colors.text}`}>AI Health Advisor</h3>
            <p className="text-gray-500 text-sm">Personalized recommendations powered by Gemini</p>
          </div>
        </div>

        {isLoadingAdvice ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className={`w-8 h-8 ${colors.textLight} animate-spin`} />
            <span className="ml-3 text-gray-500">Analyzing air quality data...</span>
          </div>
        ) : aiAdvice ? (
          <div className="ai-advice-content text-gray-700">
            <ReactMarkdown
              components={{
                // Headings
                h1: ({ children }) => (
                  <h1 className={`text-xl font-bold ${colors.text} mb-3 mt-4 first:mt-0`}>{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className={`text-lg font-bold ${colors.text} mb-2 mt-4 first:mt-0`}>{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className={`text-base font-semibold ${colors.text} mb-2 mt-3 first:mt-0`}>{children}</h3>
                ),
                // Paragraphs
                p: ({ children }) => (
                  <p className="text-gray-700 leading-relaxed mb-3 last:mb-0">{children}</p>
                ),
                // Bold text
                strong: ({ children }) => (
                  <strong className={`font-semibold ${colors.text}`}>{children}</strong>
                ),
                // Italic text
                em: ({ children }) => (
                  <em className="italic text-gray-600">{children}</em>
                ),
                // Lists
                ul: ({ children }) => (
                  <ul className="list-none space-y-2 mb-3 pl-0">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside space-y-2 mb-3 pl-0">{children}</ol>
                ),
                li: ({ children }) => (
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className={`${colors.bg} w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0`}></span>
                    <span>{children}</span>
                  </li>
                ),
                // Code (for any inline highlights)
                code: ({ children }) => (
                  <code className={`${colors.bgLight} ${colors.text} px-1.5 py-0.5 rounded text-sm font-medium`}>
                    {children}
                  </code>
                ),
                // Blockquotes
                blockquote: ({ children }) => (
                  <blockquote className={`border-l-4 ${colors.border} ${colors.bgLight} pl-4 py-2 my-3 italic`}>
                    {children}
                  </blockquote>
                ),
              }}
            >
              {aiAdvice}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="text-gray-500 text-center py-4">
            Unable to load AI recommendations. Please try again later.
          </div>
        )}
      </div>

      {/* Vulnerable Groups Warning */}
      {aqi > 100 && (
        <div className={`${colors.bgLight} ${colors.border} border-2 rounded-2xl p-5`}>
          <div className="flex items-start gap-3">
            <Shield className={`w-6 h-6 ${colors.textLight} mt-0.5`} />
            <div>
              <h4 className={`font-semibold ${colors.text} mb-2`}>Vulnerable Groups Advisory</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <Baby className="w-4 h-4" />
                  <span className="text-sm">Children: Limit outdoor play</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">Elderly: Stay indoors</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">Respiratory conditions: Use medication</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Export the color utility for use in other components
export { getAQIColors }
