import { Star } from 'lucide-react'

const testimonials = [
  { name: 'James Thornton', role: 'CEO, Thornton Industries', text: 'The TITAN X has completely transformed our manufacturing line. Productivity up 340% in the first quarter alone. Nothing else comes close.', stars: 5 },
  { name: 'Dr. Sarah Mitchell', role: 'Head of Surgery, Royal London Hospital', text: 'MEDIX has redefined what is possible in the operating theatre. The precision is extraordinary. We would not go back.', stars: 5 },
  { name: 'Marcus Webb', role: 'Property Developer, London', text: 'ARIA HOME manages my entire Mayfair residence. It is not just a robot — it is an experience. My guests are always astonished.', stars: 5 }
]

export default function Testimonials() {
  return (
    <section className="py-32 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-black tracking-tighter text-white mb-6">WHAT THEY <span className="gradient-text">SAY</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-[#111] border border-white/[0.06] rounded-3xl p-8 hover:border-white/[0.12] transition-all duration-300">
              <div className="flex gap-1 mb-6">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-zinc-300 text-base leading-relaxed mb-8 italic">&ldquo;{t.text}&rdquo;</p>
              <div>
                <div className="font-bold text-white">{t.name}</div>
                <div className="text-zinc-500 text-sm">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}