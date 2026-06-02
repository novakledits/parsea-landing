const fmt = (n) =>
  new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK', maximumFractionDigits: 0 }).format(n)

export default function StatsBar({ units }) {
  const total = units.length
  const totalCash = units.reduce((s, u) => s + Number(u.cash_available || 0), 0)
  const active = units.filter((u) => u.state === 'Aktivní').length
  const inactive = units.filter((u) => ['Pozastaveno', 'Ukončeno'].includes(u.state)).length

  const cards = [
    { label: 'Celkem unitů', value: total, icon: '🏢' },
    { label: 'Celkový cash', value: fmt(totalCash), icon: '💰' },
    { label: 'Aktivní', value: active, icon: '⚡' },
    { label: 'Pozastaveno / Ukončeno', value: inactive, icon: '⏸' },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      {cards.map((c) => (
        <div
          key={c.label}
          className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-2"
        >
          <span className="text-2xl">{c.icon}</span>
          <span className="text-2xl font-bold text-white">{c.value}</span>
          <span className="text-sm text-gray-400">{c.label}</span>
        </div>
      ))}
    </div>
  )
}
