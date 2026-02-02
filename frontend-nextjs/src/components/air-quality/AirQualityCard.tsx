interface AirQualityCardProps {
  title: string
  children: React.ReactNode
  className?: string
}

export default function AirQualityCard({ title, children, className = '' }: AirQualityCardProps) {
  return (
    <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-shadow ${className}`}>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
      {children}
    </div>
  )
}
