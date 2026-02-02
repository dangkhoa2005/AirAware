import { Wind, Shield, Clock, Globe, Heart, BarChart3, MessageCircle } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold text-white mb-6">About AirAware</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Our mission is to provide accurate air quality information to help you 
            protect your health and your family's wellbeing.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose AirAware?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Clock className="w-8 h-8" />}
              title="Real-time Data"
              description="Continuously updated air quality data from monitoring stations worldwide."
              color="emerald"
            />
            <FeatureCard
              icon={<Globe className="w-8 h-8" />}
              title="Global Coverage"
              description="Track air quality in over 100 countries and 10,000+ cities around the world."
              color="sky"
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Health Recommendations"
              description="Receive personalized advice based on current pollution levels."
              color="purple"
            />
            <FeatureCard
              icon={<BarChart3 className="w-8 h-8" />}
              title="Detailed Analysis"
              description="View detailed pollutant data: PM2.5, PM10, O3, NO2, and more."
              color="orange"
            />
            <FeatureCard
              icon={<Heart className="w-8 h-8" />}
              title="Protect Your Family"
              description="Monitor and receive alerts to protect your loved ones."
              color="rose"
            />
            <FeatureCard
              icon={<MessageCircle className="w-8 h-8" />}
              title="AI Health Advisor"
              description="Chat with our AI assistant for personalized health guidance based on air quality."
              color="teal"
            />
          </div>
        </div>
      </section>

      {/* AQI Explanation */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Understanding AQI
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            AQI (Air Quality Index) measures air quality levels. The higher the number, 
            the more severe the pollution and health concerns.
          </p>

          <div className="space-y-4">
            <AQILevel
              range="0-50"
              level="Good"
              description="Air quality is satisfactory. No health risk."
              color="bg-green-500"
            />
            <AQILevel
              range="51-100"
              level="Moderate"
              description="Acceptable. Sensitive individuals should limit prolonged outdoor exposure."
              color="bg-yellow-500"
            />
            <AQILevel
              range="101-150"
              level="Unhealthy for Sensitive Groups"
              description="People with respiratory conditions should reduce outdoor activity."
              color="bg-orange-500"
            />
            <AQILevel
              range="151-200"
              level="Unhealthy"
              description="Everyone may begin to experience health effects."
              color="bg-red-500"
            />
            <AQILevel
              range="201-300"
              level="Very Unhealthy"
              description="Health alert. Everyone should reduce outdoor activity."
              color="bg-purple-500"
            />
            <AQILevel
              range="300+"
              level="Hazardous"
              description="Emergency conditions. Avoid all outdoor activity."
              color="bg-rose-900"
            />
          </div>
        </div>
      </section>

      {/* Data Source */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Data Source</h2>
          <p className="text-gray-600 mb-8">
            Air quality data is provided by the World Air Quality Index (WAQI) - 
            a non-profit organization providing global air quality information.
          </p>
          <a
            href="https://waqi.info/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition-all"
          >
            <Globe className="w-5 h-5" />
            Learn More About WAQI
          </a>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ 
  icon, 
  title, 
  description, 
  color 
}: { 
  icon: React.ReactNode
  title: string
  description: string
  color: string 
}) {
  const colorClasses: Record<string, string> = {
    emerald: 'bg-emerald-500',
    sky: 'bg-sky-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    rose: 'bg-rose-500',
    teal: 'bg-teal-500',
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className={`${colorClasses[color]} w-14 h-14 rounded-xl flex items-center justify-center text-white mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function AQILevel({ 
  range, 
  level, 
  description, 
  color 
}: { 
  range: string
  level: string
  description: string
  color: string 
}) {
  return (
    <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-md">
      <div className={`${color} w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-sm`}>
        {range}
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-gray-800">{level}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  )
}
