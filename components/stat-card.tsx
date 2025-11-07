interface StatCardProps {
  label: string
  value: string | number
  color: string
  isText?: boolean
}

export default function StatCard({ label, value, color, isText = false }: StatCardProps) {
  if (isText) {
    return (
      <div className="bg-card border border-border rounded-lg p-4 space-y-2 hover:border-foreground/20 transition-colors">
        <p className="text-xs text-muted-foreground font-semibold">{label}</p>
        <p className="text-lg font-bold text-foreground">{value}</p>
      </div>
    )
  }

  return (
    <div className={`bg-gradient-to-br ${color} rounded-lg p-4 space-y-2`}>
      <p className="text-xs font-semibold text-white/80">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  )
}
