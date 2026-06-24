'use client'
import { ArrowDown, Play } from 'lucide-react'

interface HeroProps {
  onCTA: () => void
}

export default function Hero({ onCTA }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://v3b.fal.media/files/b/0a9f90fa/nY3m0XT7G6rbXDMEspkjt_output.mp4"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[#0a0a0a]" />
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-blue-900/20" />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-sm text-white/60 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Now available in the United Kingdom
        </div>
        
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white mb-4 leading-none">
          THE FUTURE IS
        </h1>
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 leading-none gradient-text">
          ALIVE
        </h1>
        
        <p className="text-xl md:text-2xl text-zinc-300 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          Britain&apos;s first premium AI robotics store.<br />From home companions to industrial titans.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#robots">
            <button className="bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold px-8 py-4 rounded-2xl glow-btn text-base flex items-center gap-2">
              Explore Robots
            </button>
          </a>
          <button onClick={onCTA} className="border border-white/20 text-white hover:bg-white/5 font-semibold px-8 py-4 rounded-2xl transition-all duration-300 text-base flex items-center gap-2">
            <Play size={16} /> Book a Demo
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  )
}