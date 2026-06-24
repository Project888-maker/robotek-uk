const stats = [
  { value: '6', label: 'Robot Models', sub: 'Across all categories' },
  { value: 'UK', label: 'Exclusive', sub: 'First in Britain' },
  { value: '24/7', label: 'Support', sub: 'Dedicated team' },
  { value: '5yr', label: 'Warranty', sub: 'Full coverage' }
]

export default function Stats() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a] border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl md:text-6xl font-black gradient-text mb-2">{s.value}</div>
              <div className="text-white font-bold text-lg mb-1">{s.label}</div>
              <div className="text-zinc-600 text-sm">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}