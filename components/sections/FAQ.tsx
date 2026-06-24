'use client'
import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  { q: 'How long does delivery take?', a: 'Standard delivery is 4-6 weeks from order confirmation. We offer white-glove installation and setup at your location anywhere in the UK.' },
  { q: 'Why are prices not listed?', a: 'Each robot is configured to your exact specifications — hardware, software, and integration requirements vary significantly. We provide personalised quotes within 24 hours.' },
  { q: 'Can robots be customised?', a: 'Absolutely. From aesthetic finishes to specialised software modules, every ROBOTEK unit is tailored to your requirements. Our engineering team will guide you through all options.' },
  { q: 'What does the warranty cover?', a: 'All robots come with a comprehensive 5-year warranty covering hardware, software, and unlimited over-the-air updates. On-site support available nationwide.' },
  { q: 'Can I see a demo before purchasing?', a: 'Yes. We offer private demonstrations at our London showroom or can arrange an on-site visit for enterprise clients. Contact us to schedule.' },
  { q: 'Is financing available?', a: 'Yes, we offer flexible financing options including lease-to-own arrangements for both personal and business customers. Speak to our team for details.' }
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-black tracking-tighter text-white mb-6">FAQ</h2>
          <p className="text-zinc-500">Everything you need to know.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-[#111] border border-white/[0.06] rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-7 py-6 text-left hover:bg-white/[0.02] transition"
              >
                <span className="font-semibold text-white text-base">{faq.q}</span>
                {open === i
                  ? <Minus className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                  : <Plus className="w-4 h-4 text-zinc-400 flex-shrink-0" />}
              </button>
              {open === i && (
                <div className="px-7 pb-6 text-zinc-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}