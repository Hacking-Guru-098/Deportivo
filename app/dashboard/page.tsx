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

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function Dashboard() {
  return (
    <motion.div 
      initial="initial"
      animate="animate"
      className="container mx-auto px-4 py-8"
    >
      <motion.h1 
        variants={fadeInUp}
        className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400"
      >
        Your Dashboard
      </motion.h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <motion.div variants={fadeInUp}>
          <CustomizableDashboard />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <DeviceIntegration />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <motion.div variants={fadeInUp}>
          <AIWorkoutRecommendation />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <VirtualCoach />
        </motion.div>
      </div>

      <motion.div variants={fadeInUp} className="mb-8">
        <VideoContent />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <motion.div variants={fadeInUp}>
          <Gamification />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <MealPlanner />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <motion.div variants={fadeInUp}>
          <ProgressTracker />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <CalendarIntegration />
        </motion.div>
      </div>
    </motion.div>
  )
}

