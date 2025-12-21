'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Dumbbell, Clock, Zap, Sparkles, Plus } from 'lucide-react'

type RecommendedWorkout = {
  name: string
  duration: number
  intensity: 'Low' | 'Medium' | 'High'
  exercises: string[]
  type: string
}

export default function AIWorkoutRecommendation() {
  const [workout, setWorkout] = useState<RecommendedWorkout | null>(null)
  const [loading, setLoading] = useState(false)

  const getRecommendation = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/recommendations')
      const data = await res.json()
      setWorkout(data)
    } catch (err) {
      console.error('Failed to get recommendation:', err)
    } finally {
      setLoading(false)
    }
  }

  const addToPlanner = async () => {
    if (!workout) return
    try {
      const res = await fetch('/api/workouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: `AI: ${workout.name}`,
          date: new Date().toISOString().split('T')[0],
          duration: workout.duration,
          rating: 0,
          exercises: workout.exercises.map(name => ({
            name,
            sets: 3,
            reps: 12,
            weight: 0
          }))
        })
      })
      if (res.ok) {
        alert('Workout added to your planner!')
        setWorkout(null)
      }
    } catch (err) {
      console.error('Failed to add to planner:', err)
    }
  }

  return (
    <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
        <Sparkles size={80} className="text-blue-400" />
      </div>

      <div className="relative z-10 text-center flex flex-col items-center">
        <div className="bg-blue-500/20 p-3 rounded-2xl mb-4">
          <Sparkles size={24} className="text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
          AI-Powered Suggestions
        </h2>
        <p className="text-gray-400 text-sm mb-6 max-w-[280px]">
          Let our intelligence analyze your data and suggest the perfect routine for your current state.
        </p>

        {!workout ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={getRecommendation}
            disabled={loading}
            className="bg-blue-600 text-white font-bold rounded-xl px-8 py-3 flex items-center shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-all disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              <>
                <Zap size={20} className="mr-2 fill-current" />
                Generate Now
              </>
            )}
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full bg-gray-900/50 border border-blue-500/30 rounded-2xl p-5 text-left"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{workout.type}</span>
                <h3 className="text-lg font-bold text-white">{workout.name}</h3>
              </div>
              <div className={`px-2 py-1 rounded-md text-[10px] font-bold ${workout.intensity === 'High' ? 'bg-red-500/20 text-red-400' :
                  workout.intensity === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                }`}>
                {workout.intensity}
              </div>
            </div>

            <div className="flex items-center text-gray-400 text-xs mb-4 gap-4">
              <span className="flex items-center"><Clock size={14} className="mr-1" /> {workout.duration} min</span>
              <span className="flex items-center"><Dumbbell size={14} className="mr-1" /> {workout.exercises.length} Exercises</span>
            </div>

            <ul className="space-y-1.5 mb-5">
              {workout.exercises.map((ex, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-center">
                  <span className="w-1 h-1 bg-blue-500 rounded-full mr-2" />
                  {ex}
                </li>
              ))}
            </ul>

            <div className="flex gap-2">
              <button
                onClick={addToPlanner}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold py-2 rounded-lg flex items-center justify-center transition-colors"
              >
                <Plus size={14} className="mr-1" /> Add to Planner
              </button>
              <button
                onClick={() => setWorkout(null)}
                className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 text-[11px] font-bold rounded-lg transition-colors"
              >
                Reset
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
