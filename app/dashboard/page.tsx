'use client'

import { motion } from 'framer-motion'
import DeviceIntegration from '../components/device-integration'
import AIWorkoutRecommendation from '../components/ai-workout-recommendation'
import VirtualCoach from '../components/virtual-coach'
import VideoContent from '../components/video-content'
import Gamification from '../components/gamification'
import MealPlanner from '../components/meal-planner'
import ProgressTracker from '../components/progress-tracker'
import CalendarIntegration from '../components/calendar-integration'
import CustomizableDashboard from '../components/customizable-dashboard'
import Leaderboard from '../components/leaderboard'
import { Activity, Shield, Zap, Globe } from 'lucide-react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-950/20 p-6 md:p-12 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[160px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[140px] -z-10" />

      <div className="max-w-[1600px] mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <h1 className="text-7xl font-black text-white tracking-tighter mb-4">COMMAND CENTER</h1>
            <div className="flex items-center gap-6">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.5em]">Central Intelligence & Biometric Monitoring</p>
              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase">
                <Activity size={12} className="text-green-500" /> System Online
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase">
                <Shield size={12} className="text-blue-500" /> Data Encrypted
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} initial="initial" animate="animate" className="hidden lg:flex gap-12">
            <div className="text-right">
              <p className="text-[10px] font-black text-gray-600 uppercase mb-1">Signals Sent</p>
              <p className="text-2xl font-black text-white tracking-tight">1,248</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-gray-600 uppercase mb-1">Global Sync</p>
              <p className="text-2xl font-black text-white tracking-tight">99.8%</p>
            </div>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Column - Intelligence & Protocol */}
          <div className="xl:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.1 }}>
                <CustomizableDashboard />
              </motion.div>
              <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.2 }}>
                <AIWorkoutRecommendation />
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.3 }}>
              <VideoContent />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.4 }}>
                <Gamification />
              </motion.div>
              <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.5 }}>
                <Leaderboard />
              </motion.div>
            </div>
          </div>

          {/* Right Column - Biometrics & Lab */}
          <div className="xl:col-span-1 space-y-8">
            <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.2 }}>
              <DeviceIntegration />
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.3 }}>
              <VirtualCoach />
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.4 }}>
              <ProgressTracker />
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.5 }}>
              <MealPlanner />
            </motion.div>
          </div>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-gray-800 flex justify-between items-center text-[10px] font-black text-gray-600 uppercase tracking-widest">
        <div className="flex gap-8">
          <span>Sporty OS v4.2.0</span>
          <span className="flex items-center gap-2"><Globe size={12} /> Global Latency: 4ms</span>
        </div>
        <div className="flex gap-4">
          <Zap size={14} className="text-yellow-500 animate-pulse" />
          <span>High Voltage Performance Mode</span>
        </div>
      </footer>
    </div>
  )
}
