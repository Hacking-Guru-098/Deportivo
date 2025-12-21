'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Cpu, Activity, Zap, Shield, Globe } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'DASHBOARD', href: '/dashboard', icon: Cpu },
    { name: 'TRAINING', href: '/workout-planner', icon: Activity },
    { name: 'METABOLIC', href: '/nutrition-tracker', icon: Zap },
    { name: 'NEURAL', href: '/community', icon: Globe },
  ]

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled
          ? 'bg-black/80 backdrop-blur-2xl border-gray-800 py-3'
          : 'bg-transparent border-transparent py-6'
        }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:rotate-12 transition-transform duration-500">
            <Shield size={20} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-white tracking-tighter leading-none">SPORTY OS</span>
            <span className="text-[8px] font-black text-blue-500 tracking-[0.3em] uppercase">Auth v4.2</span>
          </div>
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center bg-gray-900/40 backdrop-blur-md border border-gray-800 p-1.5 rounded-2xl">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`relative flex items-center px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isActive
                        ? 'text-white'
                        : 'text-gray-500 hover:text-white'
                      }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-bg"
                        className="absolute inset-0 bg-blue-600 rounded-xl -z-10 shadow-lg shadow-blue-500/20"
                      />
                    )}
                    <item.icon size={14} className={`mr-2 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 mr-6 border-r border-gray-800 pr-6">
            <div className="flex flex-col text-right">
              <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Signal Status</span>
              <span className="text-[10px] font-black text-green-500 uppercase tracking-widest flex items-center justify-end">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse" />
                Optimized
              </span>
            </div>
          </div>

          <Link
            href="/login"
            className="hidden sm:flex items-center bg-white text-black px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/5"
          >
            Access Terminal
          </Link>

          <button
            className="lg:hidden p-3 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors border border-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black border-b border-gray-800 overflow-hidden"
          >
            <ul className="px-6 py-8 space-y-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-4 py-4 px-6 bg-gray-900/50 rounded-2xl text-[12px] font-black uppercase tracking-[0.2em] border border-gray-800 hover:border-blue-500/50 transition-all"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <item.icon size={18} className="text-blue-500" />
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/login"
                  className="flex items-center justify-center py-5 px-6 bg-blue-600 rounded-2xl text-[12px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-500/20"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Access Terminal
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
