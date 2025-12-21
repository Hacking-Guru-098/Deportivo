'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Award, TrendingUp, Zap, Target, Star } from 'lucide-react'

type Achievement = {
  id: string
  name: string
  description: string
  icon: any
  progress: number
  total: number
  color: string
}

export default function Gamification() {
  const [workouts, setWorkouts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/workouts')
      .then(res => res.json())
      .then(data => setWorkouts(Array.isArray(data) ? data : []))
      .catch(() => setWorkouts([]))
      .finally(() => setLoading(false))
  }, [])

  // Calculate dynamic achievements
  const earlyBirdCount = workouts.filter(w => {
    // In a real app, 'date' would include time. 
    // For now we'll simulate based on some logic or keep it as 0 if no time data.
    return false
  }).length

  const totalWeightLifted = workouts.reduce((acc, w) => {
    const workoutWeight = (w.exercises || []).reduce((eAcc: number, e: any) => eAcc + (e.sets * e.reps * e.weight), 0)
    return acc + workoutWeight
  }, 0)

  const achievements: Achievement[] = [
    {
      id: 'early-bird',
      name: 'Early Bird',
      description: 'Complete 5 workouts before 8 AM',
      icon: Zap,
      progress: earlyBirdCount,
      total: 5,
      color: 'blue'
    },
    {
      id: 'consistency',
      name: 'Consistency King',
      description: 'Total workouts completed',
      icon: TrendingUp,
      progress: workouts.length,
      total: 30,
      color: 'green'
    },
    {
      id: 'strength',
      name: 'Strength Master',
      description: 'Total volume lifted (lbs)',
      icon: Award,
      progress: totalWeightLifted,
      total: 50000,
      color: 'purple'
    },
    {
      id: 'perfectionist',
      name: 'Perfectionist',
      description: 'Highest rated workouts (5 stars)',
      icon: Star,
      progress: workouts.filter(w => w.rating === 5).length,
      total: 10,
      color: 'yellow'
    }
  ]

  if (loading) return <div className="text-gray-400">Loading achievements...</div>

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 flex items-center">
          <Target className="mr-2 text-blue-400" size={24} />
          Your Milestones
        </h2>
        <div className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-500/30">
          Rank: Professional
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-gray-700/40 border border-gray-600 rounded-2xl p-4 flex items-center hover:bg-gray-700/60 transition-all border-l-4 group"
            style={{ borderLeftColor: `var(--tw-color-${achievement.color}-500)` }}
          >
            <div className={`mr-4 p-3 rounded-xl bg-${achievement.color}-500/20 text-${achievement.color}-400 group-hover:scale-110 transition-transform`}>
              <achievement.icon size={24} />
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-white text-sm">{achievement.name}</h3>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
                  {Math.round((achievement.progress / achievement.total) * 100)}% Complete
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mb-2 leading-tight">{achievement.description}</p>
              <div className="relative w-full bg-gray-600/50 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((achievement.progress / achievement.total) * 100, 100)}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={`absolute top-0 left-0 h-full rounded-full bg-gradient-to-r ${achievement.color === 'blue' ? 'from-blue-600 to-blue-400' :
                    achievement.color === 'green' ? 'from-green-600 to-green-400' :
                      achievement.color === 'purple' ? 'from-purple-600 to-purple-400' :
                        'from-yellow-600 to-yellow-400'
                    }`}
                />
              </div>
              <p className="text-[10px] text-right mt-1.5 font-mono text-gray-500">
                {achievement.progress.toLocaleString()} / {achievement.total.toLocaleString()}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
