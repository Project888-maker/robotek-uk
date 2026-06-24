'use client'
import { X } from 'lucide-react'
import { useEffect } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  robot: string
}

export default function Modal({ open, onClose, robot }: ModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-[#111] border border-white/10 rounded-3xl p-8 shadow-2xl">
        <button onClick={onClose} className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition">
          <X size={16} />
        </button>
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-3 py-1 text-purple-400 text-xs font-medium mb-3">Price Request</div>
          <h3 className="text-2xl font-black text-white">Request Pricing</h3>
          <p className="text-zinc-500 text-sm mt-1">Our team will contact you within 24 hours with a personalised quote.</p>
        </div>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-zinc-500 mb-1.5 block">Full Name</label>
              <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500/50 transition placeholder-zinc-600" placeholder="John Smith" />
            </div>
            <div>
              <label className="text-xs text-zinc-500 mb-1.5 block">Email</label>
              <input type="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500/50 transition placeholder-zinc-600" placeholder="john@company.com" />
            </div>
          </div>
          <div>
            <label className="text-xs text-zinc-500 mb-1.5 block">Phone</label>
            <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500/50 transition placeholder-zinc-600" placeholder="+44 7700 000000" />
          </div>
          <div>
            <label className="text-xs text-zinc-500 mb-1.5 block">Robot Model</label>
            <input type="text" value={robot} readOnly className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-purple-400 text-sm focus:outline-none" />
          </div>
          <div>
            <label className="text-xs text-zinc-500 mb-1.5 block">Message (optional)</label>
            <textarea rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500/50 transition placeholder-zinc-600 resize-none" placeholder="Tell us about your requirements..." />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white font-bold py-3.5 rounded-xl glow-btn text-sm">Send Request</button>
        </form>
      </div>
    </div>
  )
}