'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Mail, Watch, ArrowRight, Shield, Zap, Globe, Cpu } from 'lucide-react'
import Link from 'next/link'

const fitnessGoals = [
  { id: 'lose-weight', label: 'Fat Loss' },
  { id: 'build-muscle', label: 'Hypertrophy' },
  { id: 'stay-fit', label: 'Maintenance' },
]

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp' | 'wearable'>('password')
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, loginMethod, selectedGoal })
      })
      if (res.ok) {
        window.location.href = '/dashboard'
      } else {
        alert('Authentication failed. Verify credentials.')
      }
    } catch (err) {
      console.error('Login error:', err)
      alert('Network error in authentication sequence.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="z-10 w-full max-w-[450px]"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <Shield size={12} className="text-blue-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Secure Protocol Access</span>
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2 uppercase">TERMINAL LOGIN</h1>
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Integrated Athlete Verification</p>
        </div>

        <div className="bg-gray-900/60 backdrop-blur-3xl border border-gray-800 rounded-[40px] shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600" />

          <form onSubmit={handleSubmit} className="p-10 space-y-8">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Terminal ID (Email)</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 group-focus-within:text-blue-500 transition-colors" />
                  <input
                    type="email"
                    required
                    className="w-full bg-black/50 border border-gray-800 focus:border-blue-500/50 rounded-2xl p-4 pl-12 text-sm font-bold text-white outline-none transition-all"
                    placeholder="Enter unique ID..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {loginMethod === 'password' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Access Key (Password)</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 group-focus-within:text-blue-500 transition-colors" />
                      <input
                        type="password"
                        required
                        className="w-full bg-black/50 border border-gray-800 focus:border-blue-500/50 rounded-2xl p-4 pl-12 text-sm font-bold text-white outline-none transition-all"
                        placeholder="Enter key sequence..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex gap-2 p-1 bg-black/40 rounded-2xl border border-gray-800">
              {[
                { id: 'password', label: 'KEY', icon: Lock },
                { id: 'otp', label: 'OTP', icon: Zap },
                { id: 'wearable', label: 'WATCH', icon: Watch },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setLoginMethod(method.id as any)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${loginMethod === method.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-gray-600 hover:text-gray-400'
                    }`}
                >
                  <method.icon size={12} />
                  {method.label}
                </button>
              ))}
            </div>

            <div>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4 ml-1">Protocol Initialization Goal</p>
              <div className="grid grid-cols-3 gap-2">
                {fitnessGoals.map((goal) => (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setSelectedGoal(goal.id)}
                    className={`py-3 rounded-xl text-[9px] font-black uppercase tracking-tighter border transition-all ${selectedGoal === goal.id
                        ? 'bg-cyan-600/10 border-cyan-500 text-cyan-400'
                        : 'bg-black/40 border-gray-800 text-gray-600 hover:border-gray-700'
                      }`}
                  >
                    {goal.label}
                  </button>
                ))}
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black font-black py-4 rounded-2xl text-[11px] uppercase tracking-[0.3em] transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-white/5 disabled:opacity-50 group flex items-center justify-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? (
                <Cpu className="animate-spin h-5 w-5" />
              ) : (
                <>
                  Connect Terminal
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>
          </form>

          <div className="px-10 py-6 bg-black/40 border-t border-gray-800 flex flex-col gap-4">
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
              <a href="#" className="text-gray-600 hover:text-blue-400 transition-colors underline decoration-gray-800">
                Reset Key
              </a>
              <Link href="/signup" className="text-blue-500 hover:text-blue-400 transition-colors flex items-center gap-2">
                New Terminal Access <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-8 text-[10px] font-black text-gray-700 uppercase tracking-[0.4em]">
          <span className="flex items-center gap-2"><Globe size={14} /> Global Node A</span>
          <span className="flex items-center gap-2"><Lock size={14} /> AES-256 SYNC</span>
        </div>
      </motion.div>
    </div>
  )
}
