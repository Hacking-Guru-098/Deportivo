'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Lock, Mail, ArrowRight, Shield, Cpu, Zap, Globe } from 'lucide-react'
import Link from 'next/link'

export default function Signup() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            alert("Security error: Password sequence mismatch.")
            return
        }

        setIsLoading(true)
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            })

            if (res.ok) {
                alert('Terminal Node authorized. Proceed to login.')
                window.location.href = '/login'
            } else {
                const data = await res.json()
                alert(data.error || 'Authorization failed.')
            }
        } catch (err) {
            console.error('Signup error:', err)
            alert('Signal interruption during node initialization.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-green-600/5 rounded-full blur-[160px]" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="z-10 w-full max-w-[480px]"
            >
                <div className="text-center mb-10">
                    <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-6">
                        <Cpu size={12} className="text-green-500" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-400">Node Initialization Protocol</span>
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter mb-2 uppercase">REGISTER NODE</h1>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Establish Secure Athletic Link</p>
                </div>

                <div className="bg-gray-900/60 backdrop-blur-3xl border border-gray-800 rounded-[40px] shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 via-blue-500 to-green-600" />

                    <form onSubmit={handleSubmit} className="p-10 space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Athlete handle (Name)</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 group-focus-within:text-green-500 transition-colors" />
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-black/50 border border-gray-800 focus:border-green-500/50 rounded-2xl p-4 pl-12 text-sm font-bold text-white outline-none transition-all"
                                        placeholder="Full identification..."
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Terminal ID (Email)</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 group-focus-within:text-green-500 transition-colors" />
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-black/50 border border-gray-800 focus:border-green-500/50 rounded-2xl p-4 pl-12 text-sm font-bold text-white outline-none transition-all"
                                        placeholder="Unique network ID..."
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Access Key</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 group-focus-within:text-green-500 transition-colors" />
                                        <input
                                            type="password"
                                            required
                                            className="w-full bg-black/50 border border-gray-800 focus:border-green-500/50 rounded-2xl p-4 pl-12 text-sm font-bold text-white outline-none transition-all"
                                            placeholder="Security key..."
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Re-verify Key</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 group-focus-within:text-green-500 transition-colors" />
                                        <input
                                            type="password"
                                            required
                                            className="w-full bg-black/50 border border-gray-800 focus:border-green-500/50 rounded-2xl p-4 pl-12 text-sm font-bold text-white outline-none transition-all"
                                            placeholder="Confirm key..."
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-white text-black font-black py-4 rounded-2xl text-[11px] uppercase tracking-[0.3em] transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-white/5 disabled:opacity-50 group flex items-center justify-center gap-3 mt-4"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isLoading ? (
                                <Zap className="animate-spin h-5 w-5" />
                            ) : (
                                <>
                                    Authorize Node
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </motion.button>
                    </form>

                    <div className="px-10 py-6 bg-black/40 border-t border-gray-800 text-center">
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                            Existing node detected?{' '}
                            <Link href="/login" className="text-green-500 hover:text-green-400 transition-colors underline decoration-gray-800 ml-2">
                                Synchronize Now
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-12 flex justify-center gap-8 text-[10px] font-black text-gray-700 uppercase tracking-[0.4em]">
                    <span className="flex items-center gap-2"><Globe size={14} /> Node B [Asia]</span>
                    <span className="flex items-center gap-2"><Shield size={14} /> SSL Protocol</span>
                </div>
            </motion.div>
        </div>
    )
}
