'use client'
import { useState } from 'react'

const robots = [
  {
    id: 1,
    name: 'ARIA HOME',
    category: 'Home & Living',
    description: 'Your intelligent home companion. Manages household tasks, monitors your family, and adapts to your lifestyle.',
    image: 'https://fal.media/files/rabbit/C-rGl5V-nVmEqe6Pf_YUo_b8ae3e6026774f0ebf3d0e0d0e5c3b66.jpg',
    color: 'from-blue-600 to-cyan-500'
  },
  {
    id: 2,
    name: 'NEXUS PRO',
    category: 'Professional',
    description: 'Engineered for the modern workplace. Handles complex tasks, attends meetings, and integrates with your team.',
    image: 'https://fal.media/files/lion/dkfbHpBvJKbkxqvYmFBkL_b8ae3e6026774f0ebf3d0e0d0e5c3b66.jpg',
    color: 'from-violet-600 to-purple-500'
  },
  {
    id: 3,
    name: 'EVE',
    category: 'Companion',
    description: 'The pinnacle of social robotics. Emotionally intelligent, strikingly beautiful, and deeply personal.',
    image: 'https://fal.media/files/zebra/9Qm8vKpL2nRxTdWqA_companion.jpg',
    color: 'from-rose-600 to-pink-500'
  },
  {
    id: 4,
    name: 'TITAN X',
    category: 'Industrial',
    description: 'Built for the most demanding environments. Superhuman strength, precision engineering, zero downtime.',
    image: 'https://fal.media/files/tiger/mK9pLxN3vQrWdY7zA_industrial.jpg',
    color: 'from-orange-600 to-amber-500'
  },
  {
    id: 5,
    name: 'SENTINEL',
    category: 'Security',
    description: 'Your ultimate guardian. 360° awareness, threat detection, and real-time response. Never sleeps.',
    image: 'https://fal.media/files/panda/xR2mNpK8vLqWdT5zA_security.jpg',
    color: 'from-red-600 to-rose-500'
  },
  {
    id: 6,
    name: 'MEDIX',
    category: 'Medical',
    description: 'Precision healthcare robotics. Assists surgeons, monitors patients, and delivers pharmaceutical-grade care.',
    image: 'https://fal.media/files/koala/yN4kPmL7vRxWdQ9zA_medical.jpg',
    color: 'from-emerald-600 to-teal-500'
  }
]

interface CollectionProps {
  onRequest: (robot: string) => void
}

export default function Collection({ onRequest }: CollectionProps) {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="robots" className="py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-400 mb-6">Our Collection</div>
          <h2 className="text-6xl md:text-7xl font-black tracking-tighter text-white mb-6">SIX CATEGORIES.<br /><span className="gradient-text">INFINITE POSSIBILITIES.</span></h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto">Every robot is configured to your exact specifications. Pricing available on request.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {robots.map((robot) => (
            <div
              key={robot.id}
              className="robot-card relative rounded-3xl overflow-hidden cursor-pointer group"
              style={{ height: '480px' }}
              onMouseEnter={() => setHovered(robot.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <img
                src={robot.image}
                alt={robot.name}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)'
                  target.src = ''
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className={`absolute inset-0 bg-gradient-to-br ${robot.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="absolute top-5 left-5">
                <span className={`inline-flex items-center bg-gradient-to-r ${robot.color} text-white text-xs font-bold px-3 py-1.5 rounded-full`}>
                  {robot.category}
                </span>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <h3 className="text-3xl font-black text-white tracking-tighter mb-2">{robot.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">{robot.description}</p>
                <button
                  onClick={() => onRequest(robot.name)}
                  className="w-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold py-3 rounded-xl hover:bg-white/20 transition-all duration-300 text-sm"
                >
                  Request Price
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-zinc-600 text-sm">Each robot is configured to your exact specifications — pricing available on request</p>
        </div>
      </div>
    </section>
  )
}