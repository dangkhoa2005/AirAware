'use client'

import { useState } from 'react'
import { Search, MapPin, Wind, Droplets, Thermometer, Gauge, AlertTriangle } from 'lucide-react'
import AQIDisplay, { getAQIColors } from '@/components/air-quality/AQIDisplay'
import PollutantCard from '@/components/air-quality/PollutantCard'
import TimeInfo from '@/components/air-quality/TimeInfo'
import SearchCity from '@/components/SearchCity'
import ChatBot from '@/components/chat/ChatBot'
import { fetchAirQualityByCity, fetchAirQualityByGeo, AirQualityData } from '@/lib/api'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function Home() {
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (city: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchAirQualityByCity(city)
      setAirQuality(data)
    } catch (err) {
      setError('Could not find data for this city. Please try again.')
      setAirQuality(null)
    } finally {
      setLoading(false)
    }
  }

  const handleGeoLocation = async () => {
    if (!navigator.geolocation) {
      setError('Your browser does not support geolocation.')
      return
    }

    setLoading(true)
    setError(null)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const data = await fetchAirQualityByGeo(
            position.coords.latitude,
            position.coords.longitude
          )
          setAirQuality(data)
        } catch (err) {
          setError('Could not fetch data. Please try again.')
        } finally {
          setLoading(false)
        }
      },
      (err) => {
        setError('Could not determine your location.')
        setLoading(false)
      }
    )
  }

  // Prepare air quality data for chatbot
  const chatAirQualityData = airQuality ? {
    city: airQuality.data.city.name,
    aqi: airQuality.data.aqi,
    dominant_pollutant: airQuality.data.dominentpol,
    pm25: airQuality.data.iaqi.pm25?.v,
    pm10: airQuality.data.iaqi.pm10?.v,
    temperature: airQuality.data.iaqi.t?.v,
    humidity: airQuality.data.iaqi.h?.v,
    time: airQuality.data.time.iso
  } : undefined

  // Get dynamic colors based on AQI
  const aqiColors = airQuality ? getAQIColors(airQuality.data.aqi) : null

  return (
    <div className="min-h-screen">
      {/* Hero Section - Dynamic color based on AQI */}
      <section className={`relative overflow-hidden py-20 px-4 ${
        aqiColors ? aqiColors.gradient : 'bg-gradient-to-br from-sky-500 via-emerald-400 to-teal-500'
      }`}>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              🌿 AirAware
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
              Real-time Air Quality Monitoring
            </p>
          </div>

          {/* Search Section */}
          <div className="max-w-2xl mx-auto">
            <SearchCity onSearch={handleSearch} onGeoLocation={handleGeoLocation} />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {loading && (
            <div className="flex justify-center py-20">
              <LoadingSpinner />
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
              <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <p className="text-red-600 text-lg">{error}</p>
            </div>
          )}

          {airQuality && !loading && (
            <div className="space-y-8">
              {/* City Info Header with dynamic color */}
              <div className="text-center">
                <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full shadow-lg ${
                  aqiColors ? `${aqiColors.bgLight} ${aqiColors.border} border-2` : 'bg-white/80'
                }`}>
                  <MapPin className={`w-5 h-5 ${aqiColors ? aqiColors.textLight : 'text-emerald-500'}`} />
                  <span className={`text-lg font-semibold ${aqiColors ? aqiColors.text : 'text-gray-700'}`}>
                    {airQuality.data.city.name}
                  </span>
                </div>
              </div>

              {/* Main AQI Display with AI Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* AQI Display - Takes more space */}
                <div className="lg:col-span-2">
                  <AQIDisplay 
                    aqi={airQuality.data.aqi} 
                    dominantPollutant={airQuality.data.dominentpol || 'pm25'}
                    cityName={airQuality.data.city.name}
                  />
                </div>

                {/* Time Info */}
                <div>
                  <TimeInfo time={airQuality.data.time} />
                </div>
              </div>

              {/* Pollutants Grid with dynamic accent colors */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {airQuality.data.iaqi.pm25 && (
                  <PollutantCard
                    name="PM2.5"
                    value={airQuality.data.iaqi.pm25.v}
                    unit="µg/m³"
                    icon={<Wind className="w-6 h-6" />}
                    description="Fine Dust"
                    color="emerald"
                    aqiLevel={airQuality.data.aqi}
                  />
                )}
                {airQuality.data.iaqi.pm10 && (
                  <PollutantCard
                    name="PM10"
                    value={airQuality.data.iaqi.pm10.v}
                    unit="µg/m³"
                    icon={<Wind className="w-6 h-6" />}
                    description="Coarse Dust"
                    color="sky"
                    aqiLevel={airQuality.data.aqi}
                  />
                )}
                {airQuality.data.iaqi.t && (
                  <PollutantCard
                    name="Temperature"
                    value={airQuality.data.iaqi.t.v}
                    unit="°C"
                    icon={<Thermometer className="w-6 h-6" />}
                    description="Weather"
                    color="coral"
                    aqiLevel={airQuality.data.aqi}
                  />
                )}
                {airQuality.data.iaqi.h && (
                  <PollutantCard
                    name="Humidity"
                    value={airQuality.data.iaqi.h.v}
                    unit="%"
                    icon={<Droplets className="w-6 h-6" />}
                    description="Moisture"
                    color="blue"
                    aqiLevel={airQuality.data.aqi}
                  />
                )}
                {airQuality.data.iaqi.p && (
                  <PollutantCard
                    name="Pressure"
                    value={airQuality.data.iaqi.p.v}
                    unit="hPa"
                    icon={<Gauge className="w-6 h-6" />}
                    description="Atmospheric"
                    color="purple"
                    aqiLevel={airQuality.data.aqi}
                  />
                )}
                {airQuality.data.iaqi.w && (
                  <PollutantCard
                    name="Wind"
                    value={airQuality.data.iaqi.w.v}
                    unit="m/s"
                    icon={<Wind className="w-6 h-6" />}
                    description="Speed"
                    color="teal"
                    aqiLevel={airQuality.data.aqi}
                  />
                )}
              </div>

              {/* AQI Levels Guide - Highlight current level */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                  Air Quality Index Levels
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <AQILevelBadge 
                    level="Good" 
                    range="0-50" 
                    color="bg-green-500" 
                    isActive={airQuality.data.aqi <= 50}
                  />
                  <AQILevelBadge 
                    level="Moderate" 
                    range="51-100" 
                    color="bg-yellow-500"
                    isActive={airQuality.data.aqi > 50 && airQuality.data.aqi <= 100}
                  />
                  <AQILevelBadge 
                    level="Unhealthy (SG)" 
                    range="101-150" 
                    color="bg-orange-500"
                    isActive={airQuality.data.aqi > 100 && airQuality.data.aqi <= 150}
                  />
                  <AQILevelBadge 
                    level="Unhealthy" 
                    range="151-200" 
                    color="bg-red-500"
                    isActive={airQuality.data.aqi > 150 && airQuality.data.aqi <= 200}
                  />
                  <AQILevelBadge 
                    level="Very Unhealthy" 
                    range="201-300" 
                    color="bg-purple-500"
                    isActive={airQuality.data.aqi > 200 && airQuality.data.aqi <= 300}
                  />
                  <AQILevelBadge 
                    level="Hazardous" 
                    range="300+" 
                    color="bg-rose-900"
                    isActive={airQuality.data.aqi > 300}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!airQuality && !loading && !error && (
            <div className="text-center py-20">
              <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-emerald-400 to-sky-500 rounded-full flex items-center justify-center animate-float">
                <Search className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-700 mb-4">
                Explore Air Quality
              </h2>
              <p className="text-gray-500 text-lg max-w-md mx-auto">
                Enter a city name or use your current location to view air quality information
              </p>
            </div>
          )}
        </div>
      </section>

      {/* AI ChatBot */}
      <ChatBot airQualityData={chatAirQualityData} />
    </div>
  )
}

function AQILevelBadge({ 
  level, 
  range, 
  color, 
  isActive 
}: { 
  level: string
  range: string
  color: string
  isActive?: boolean 
}) {
  return (
    <div className={`
      ${color} rounded-xl p-4 text-center text-white shadow-lg 
      transform transition-all duration-300
      ${isActive 
        ? 'scale-110 ring-4 ring-white shadow-2xl' 
        : 'opacity-60 hover:opacity-100 hover:scale-105'
      }
    `}>
      <p className="font-bold text-sm">{level}</p>
      <p className="text-xs opacity-90">{range}</p>
      {isActive && (
        <div className="mt-2 text-xs font-semibold bg-white/30 rounded-full px-2 py-0.5">
          Current
        </div>
      )}
    </div>
  )
}
