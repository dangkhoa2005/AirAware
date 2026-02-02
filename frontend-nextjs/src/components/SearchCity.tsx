'use client'

import { useState } from 'react'
import { Search, MapPin, Loader2 } from 'lucide-react'

interface SearchCityProps {
  onSearch: (city: string) => void
  onGeoLocation: () => void
}

export default function SearchCity({ onSearch, onGeoLocation }: SearchCityProps) {
  const [city, setCity] = useState('')
  const [isLocating, setIsLocating] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (city.trim()) {
      onSearch(city.trim())
    }
  }

  const handleGeoClick = async () => {
    setIsLocating(true)
    await onGeoLocation()
    setIsLocating(false)
  }

  const popularCities = ['Hanoi', 'Ho Chi Minh', 'Da Nang', 'Tokyo', 'Seoul', 'Singapore', 'New York', 'London']

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-white/50 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 text-gray-700 placeholder-gray-400 shadow-lg transition-all text-lg"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-emerald-500/30 transform hover:-translate-y-1 transition-all"
          >
            Search
          </button>
        </div>
      </form>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={handleGeoClick}
          disabled={isLocating}
          className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl hover:bg-white/30 transition-all disabled:opacity-50"
        >
          {isLocating ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <MapPin className="w-5 h-5" />
          )}
          {isLocating ? 'Locating...' : 'Use Current Location'}
        </button>
      </div>

      {/* Popular Cities */}
      <div className="text-center">
        <p className="text-white/70 text-sm mb-3">Popular cities:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {popularCities.map((cityName) => (
            <button
              key={cityName}
              onClick={() => onSearch(cityName)}
              className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white text-sm rounded-full border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all"
            >
              {cityName}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
