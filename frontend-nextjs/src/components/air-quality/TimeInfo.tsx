import { Clock, Calendar, Globe } from 'lucide-react'

interface TimeInfoProps {
  time: {
    s: string
    tz: string
    v: number
    iso: string
  }
}

export default function TimeInfo({ time }: TimeInfoProps) {
  const date = new Date(time.iso)
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl h-full">
      <h3 className="text-lg font-semibold text-gray-700 mb-6 flex items-center gap-2">
        <Clock className="w-5 h-5 text-emerald-500" />
        Measurement Time
      </h3>
      
      <div className="space-y-4">
        {/* Date */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Date</p>
              <p className="text-gray-700 font-medium">{formatDate(date)}</p>
            </div>
          </div>
        </div>

        {/* Time */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Time</p>
              <p className="text-gray-700 font-medium text-lg">{formatTime(date)}</p>
            </div>
          </div>
        </div>

        {/* Timezone */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider">Timezone</p>
              <p className="text-gray-700 font-medium">{time.tz}</p>
            </div>
          </div>
        </div>

        {/* Timestamp */}
        <div className="text-center pt-2">
          <p className="text-xs text-gray-400">
            Unix Timestamp: <span className="font-mono">{time.v}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
