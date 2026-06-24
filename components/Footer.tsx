import { Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-black tracking-tighter text-white">ROBOTEK</span>
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">Britain's first premium AI robotics store. Redefining what it means to live and work alongside artificial intelligence.</p>
            <div className="flex gap-4 mt-6">
              {[Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {[['Products',['Home Robots','Professional','Companions','Industrial','Security','Medical']],['Company',['About Us','Careers','Press','Partners']],['Support',['Contact','FAQ','Warranty','Demos']]].map(([cat, links]) => (
            <div key={cat as string}>
              <div className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">{cat as string}</div>
              <ul className="space-y-3">
                {(links as string[]).map(l => (
                  <li key={l}><a href="#" className="text-zinc-500 hover:text-white text-sm transition">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-xs">© 2025 ROBOTEK Ltd. All rights reserved. Registered in England & Wales.</p>
          <div className="flex gap-6">
            {['Privacy Policy','Terms of Service','Cookie Policy'].map(l => (
              <a key={l} href="#" className="text-zinc-600 hover:text-zinc-400 text-xs transition">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}