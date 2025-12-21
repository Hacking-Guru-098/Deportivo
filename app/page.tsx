'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Dumbbell, Heart, Brain, Zap, Utensils, Activity, TrendingUp, Battery, BarChart, Bot, Shield, Globe, Cpu, ChevronRight } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Footer from './components/Footer'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
}

const data = [
  { name: 'Node A', Performance: 4000, Recovery: 2400 },
  { name: 'Node B', Performance: 3000, Recovery: 1398 },
  { name: 'Node C', Performance: 2000, Recovery: 9800 },
  { name: 'Node D', Performance: 2780, Recovery: 3908 },
  { name: 'Node E', Performance: 1890, Recovery: 4800 },
  { name: 'Node F', Performance: 2390, Recovery: 3800 },
  { name: 'Node G', Performance: 3490, Recovery: 4300 },
]

export default function Home() {
  return (
    <div className="bg-black text-white selection:bg-blue-500 selection:text-white overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[140px]" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-6 md:p-24">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-8"
          >
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">System Version 4.2.0 Final Build</span>
          </motion.div>

          <motion.h1
            className="text-7xl md:text-9xl font-black mb-8 bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-gray-500 tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            SPORTY OS
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium leading-relaxed tracking-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            The comprehensive biometric infrastructure for high-performance evolution. Synchronize your training, nutrition, and community in one neural network.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/dashboard" className="bg-white text-black font-black py-4 px-10 rounded-2xl text-xs uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/10">
              Initialize Command Center
            </Link>
            <Link href="/signup" className="bg-gray-900 text-white border border-gray-800 font-black py-4 px-10 rounded-2xl text-xs uppercase tracking-[0.2em] transition-all hover:bg-gray-800 hover:border-gray-700 active:scale-95">
              Secure Terminal Access
            </Link>
          </motion.div>
        </motion.div>

        {/* Decorative Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-px h-20 bg-gradient-to-b from-blue-500 to-transparent" />
          <span className="text-[8px] font-black uppercase tracking-[0.4em] text-gray-600 rotate-90 ml-6 whitespace-nowrap">Scroll to Decrypt</span>
        </motion.div>
      </section>

      {/* Operational Modules Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <motion.div {...fadeInUp}>
              <h2 className="text-5xl font-black text-white tracking-tighter mb-4 uppercase">CORE MODULES</h2>
              <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em]">Integrated Performance Stack</p>
            </motion.div>
            <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-gray-600 uppercase tracking-widest max-w-sm ml-auto">
                Every aspect of your athletic journey, modularized and enhanced by the SPORTY neural engine.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Activity, title: 'Training OS', desc: 'Advanced protocol planning with modular exercise injection.', href: '/workout-planner', color: 'blue' },
              { icon: Utensils, title: 'Metabolic Lab', desc: 'Real-time nutrient synthesis monitoring and intake tracking.', href: '/nutrition-tracker', color: 'orange' },
              { icon: Zap, title: 'Neural Feed', desc: 'Synchronized community synchronization and social activity.', href: '/community', color: 'cyan' },
              { icon: Cpu, title: 'Command Center', desc: 'Centralized biometric dashboard with cross-module insights.', href: '/dashboard', color: 'green' },
            ].map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group h-full"
              >
                <Link href={module.href} className="flex flex-col h-full bg-gray-900/40 border border-gray-800 rounded-[32px] p-8 hover:border-white/20 transition-all backdrop-blur-sm shadow-2xl">
                  <div className={`mb-8 p-4 rounded-2xl bg-${module.color}-500/10 text-${module.color}-400 w-fit group-hover:scale-110 transition-transform duration-500`}>
                    <module.icon size={32} />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-4 tracking-tighter uppercase">{module.title}</h3>
                  <p className="text-gray-500 text-sm font-bold leading-relaxed mb-8 flex-grow">{module.desc}</p>
                  <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                    Access Module <ChevronRight size={14} className="ml-2" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Biometric Synthesis Section */}
      <section className="py-32 bg-gray-900/40 border-y border-gray-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[300px] bg-blue-500/5 blur-[120px] -z-10" />

        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-black/60 border border-gray-800 rounded-[40px] p-10 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-white uppercase tracking-tight">Biometric Synthesis</h3>
                <Activity className="text-blue-500" size={24} />
              </div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis dataKey="name" stroke="#444" fontSize={10} fontStyle="italic" />
                    <YAxis stroke="#444" fontSize={10} fontStyle="italic" />
                    <Area type="monotone" dataKey="Performance" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorPerf)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-black text-white tracking-tighter mb-8 uppercase">NEURAL ENGINE INSIGHTS</h2>
              <div className="space-y-8">
                {[
                  { icon: Bot, title: 'AI-Powered Protocols', desc: 'Predictive algorithms generate optimized workout sequences based on metabolic history.' },
                  { icon: TrendingUp, title: 'Growth Vector Analytics', desc: 'Visualize your progress across multiple dimensions: Strength, Endurance, and Recovery.' },
                  { icon: Shield, title: 'Quantum Security', desc: 'Your biometric data is secured with state-of-the-art encryption across the sync network.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gray-800 flex items-center justify-center text-white border border-gray-700">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-white uppercase tracking-tight mb-2">{item.title}</h4>
                      <p className="text-gray-500 text-sm font-bold leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Connectivity Section */}
      <section className="py-40">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-12 uppercase leading-none">THE NETWORK IS WAITING.</h2>
            <p className="text-lg md:text-xl text-gray-500 font-bold mb-16 tracking-tight leading-relaxed max-w-2xl mx-auto">
              Join the global synchronization network of elite performers. Elevate your status and unlock the full potential of your biometrics.
            </p>
            <div className="inline-flex flex-col sm:flex-row gap-6">
              <Link href="/signup" className="bg-blue-600 text-white font-black py-5 px-16 rounded-[24px] text-xs uppercase tracking-[0.3em] transition-all hover:bg-blue-500 hover:scale-105 active:scale-95 shadow-2xl shadow-blue-500/30">
                Initiate Connection
              </Link>
              <div className="flex items-center gap-6 px-10 text-[10px] font-black uppercase text-gray-600 tracking-[0.2em]">
                <span className="flex items-center gap-2"><Globe size={14} /> Global Sync</span>
                <span className="flex items-center gap-2"><Cpu size={14} /> v4.2 Core</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
