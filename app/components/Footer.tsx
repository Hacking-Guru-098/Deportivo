import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Zap, Globe, ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black/80 backdrop-blur-xl border-t border-gray-800 py-16 relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] -z-10" />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <h3 className="text-3xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 tracking-tighter">
              SPORTY OS
            </h3>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed mb-6">
              The definitive biometric infrastructure for elite human performance. Build, track, and synchronize your evolution.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-gray-800 rounded-xl text-gray-400 hover:text-blue-400 hover:bg-gray-700 transition-all border border-gray-700">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Module Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: 'Command Center', href: '/dashboard' },
                { label: 'Training OS', href: '/workout-planner' },
                { label: 'Metabolic Lab', href: '/nutrition-tracker' },
                { label: 'Neural Feed', href: '/community' }
              ].map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm font-bold text-gray-500 hover:text-white transition-colors flex items-center group">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Protocol Updates</h4>
            <p className="text-[10px] font-bold text-gray-600 mb-4 tracking-widest uppercase">Subscribe to the Synchronicity Newsletter</p>
            <form className="flex bg-gray-900 border border-gray-800 rounded-2xl p-1 focus-within:border-blue-500/50 transition-all shadow-inner">
              <input
                type="email"
                placeholder="Terminal ID (Email)"
                className="bg-transparent text-xs font-bold text-white px-4 py-3 w-full outline-none"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white rounded-[14px] px-4 py-2 hover:bg-blue-500 transition-all font-black text-[10px] uppercase tracking-widest"
              >
                Connect
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-xl text-green-500 border border-green-500/20">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white uppercase tracking-tighter">High Efficiency</p>
                  <p className="text-[8px] font-bold text-gray-600 uppercase">99.9% Up-time</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-xl text-blue-500 border border-blue-500/20">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white uppercase tracking-tighter">Quantum Security</p>
                  <p className="text-[8px] font-bold text-gray-600 uppercase">256-bit AES</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800/50 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">&copy; {new Date().getFullYear()} SPORTY OS | DEPORTIVO INTERACTIVE</p>
          <div className="flex items-center gap-6 text-[10px] font-bold text-gray-600 uppercase tracking-widest">
            <span className="flex items-center gap-2 underline decoration-gray-800 hover:decoration-blue-500 transition-all cursor-pointer">Protocol Status</span>
            <span className="flex items-center gap-2 underline decoration-gray-800 hover:decoration-blue-500 transition-all cursor-pointer">Terms of Service</span>
            <span className="flex items-center gap-2"><Globe size={12} className="text-gray-700" /> English [US]</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
