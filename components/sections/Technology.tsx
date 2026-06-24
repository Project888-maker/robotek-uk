import { Brain, Zap, Eye, RefreshCw } from 'lucide-react'

const features = [
  { icon: Brain, title: 'AI Neural Core', desc: 'Powered by next-generation neural processing. Learns, adapts, and evolves with every interaction.', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
  { icon: Zap, title: 'Haptic Sensation', desc: 'Advanced tactile feedback systems that replicate human touch with extraordinary precision.', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  { icon: Eye, title: 'Vision & Voice', desc: '360° spatial awareness combined with natural language processing in 47 languages.', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
  { icon: RefreshCw, title: 'Self-Learning', desc: 'Continuous over-the-air updates ensure your robot grows smarter every single day.', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' }
]

export default function Technology() {
  return (
    <section id="technology" className="py-32 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-400 mb-6">Technology</div>
          <h2 className="text-6xl md:text-7xl font-black tracking-tighter text-white mb-6">BUILT <span className="gradient-text">DIFFERENT</span></h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto">Every component engineered to the highest standard. No compromises.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-[#111] border border-white/[0.06] rounded-2xl p-8 hover:bg-[#161616] hover:border-white/[0.12] transition-all duration-300 hover:-translate-y-2 group">
              <div className={`w-12 h-12 rounded-2xl ${f.bg} border flex items-center justify-center mb-6`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}