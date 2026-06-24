'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-white">ROBOTEK</span>
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
        </div>
        <div className="hidden md:flex items-center gap-10">
          {['Home','Robots','Technology','About','Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-zinc-400 hover:text-white text-sm font-medium transition-colors duration-200">{l}</a>
          ))}
        </div>
        <button className="hidden md:block bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl glow-btn">Request Access</button>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#0a0a0a]/98 backdrop-blur-xl border-t border-white/5 px-6 py-6 space-y-4">
          {['Home','Robots','Technology','About','Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block text-zinc-300 hover:text-white font-medium transition">{l}</a>
          ))}
          <button className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold py-3 rounded-xl mt-4">Request Access</button>
        </div>
      )}
    </nav>
  )
}