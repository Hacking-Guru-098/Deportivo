'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd'
import { Settings, Move, Activity, Flame, Target, TrendingUp } from 'lucide-react'

type Widget = {
  id: string
  title: string
  component: React.ReactNode
}

const WorkoutSummary = ({ data }: { data: any[] }) => {
  const today = new Date().toISOString().split('T')[0]
  const todayWorkout = Array.isArray(data) ? data.find(w => w.date === today) : null

  return (
    <div className="bg-gray-900/40 rounded-xl p-4 border border-gray-700">
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Today's Protocol</h4>
        <Activity size={16} className="text-blue-400" />
      </div>
      {todayWorkout ? (
        <div>
          <p className="text-lg font-bold text-white mb-1">{todayWorkout.title}</p>
          <ul className="space-y-1">
            {todayWorkout.exercises.map((ex: any, i: number) => (
              <li key={i} className="text-xs text-gray-400 flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                {ex.name}: {ex.sets}x{ex.reps}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-sm text-gray-500 italic">No workout scheduled for today.</p>
      )}
    </div>
  )
}

const NutritionTrackerWidget = ({ meals }: { meals: any[] }) => {
  const totalCals = Array.isArray(meals) ? meals.reduce((acc, m) => acc + (m.calories || 0), 0) : 0
  const goalCals = 2500
  const percentage = Math.min((totalCals / goalCals) * 100, 100)

  return (
    <div className="bg-gray-900/40 rounded-xl p-4 border border-gray-700">
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Fuel Intake</h4>
        <Flame size={16} className="text-orange-400" />
      </div>
      <div className="mb-2 flex justify-between items-end">
        <span className="text-2xl font-black text-white">{totalCals}<span className="text-xs text-gray-500 ml-1">kcal</span></span>
        <span className="text-xs text-gray-500 font-bold">{goalCals} goal</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className="h-full bg-gradient-to-r from-orange-600 to-yellow-400 rounded-full"
        />
      </div>
    </div>
  )
}

const FitnessGoals = () => (
  <div className="bg-gray-900/40 rounded-xl p-4 border border-gray-700">
    <div className="flex justify-between items-center mb-3">
      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Core Objectives</h4>
      <Target size={16} className="text-green-400" />
    </div>
    <ul className="space-y-2">
      <li className="flex items-center text-xs text-white bg-gray-800/50 p-2 rounded-lg">
        <span className="w-2 h-2 bg-green-500 rounded-full mr-3 shadow-lg shadow-green-500/20" />
        Reach 15% Body Fat
      </li>
      <li className="flex items-center text-xs text-white bg-gray-800/50 p-2 rounded-lg">
        <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3" />
        Bench Press 225lbs
      </li>
    </ul>
  </div>
)

const ProgressCharts = () => (
  <div className="bg-gray-900/40 rounded-xl p-4 border border-gray-700">
    <div className="flex justify-between items-center mb-3">
      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Growth Vector</h4>
      <TrendingUp size={16} className="text-purple-400" />
    </div>
    <div className="h-24 flex items-end justify-between gap-1">
      {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: i * 0.1 }}
          className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-sm"
        />
      ))}
    </div>
  </div>
)

export default function CustomizableDashboard() {
  const [workouts, setWorkouts] = useState<any[]>([])
  const [meals, setMeals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [widgets, setWidgets] = useState<string[]>(['workout', 'nutrition', 'goals', 'progress'])

  useEffect(() => {
    Promise.all([
      fetch('/api/workouts').then(res => res.json()),
      fetch('/api/nutrition').then(res => res.json())
    ]).then(([wData, mData]) => {
      setWorkouts(Array.isArray(wData) ? wData : [])
      setMeals(Array.isArray(mData) ? mData : [])
    }).finally(() => setLoading(false))
  }, [])

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return
    const items = Array.from(widgets)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)
    setWidgets(items)
  }

  const renderWidget = (id: string) => {
    switch (id) {
      case 'workout': return <WorkoutSummary data={workouts} />
      case 'nutrition': return <NutritionTrackerWidget meals={meals} />
      case 'goals': return <FitnessGoals />
      case 'progress': return <ProgressCharts />
      default: return null
    }
  }

  const getTitle = (id: string) => {
    switch (id) {
      case 'workout': return 'Workout Summary'
      case 'nutrition': return 'Nutrition Tracker'
      case 'goals': return 'Fitness Goals'
      case 'progress': return 'Progress Analytics'
      default: return ''
    }
  }

  if (loading) return <div className="text-gray-400">Loading modules...</div>

  return (
    <div className="bg-gray-800 rounded-3xl p-6 border border-gray-700 shadow-2xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter">OS: SPORTY</h2>
          <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Interface Customization Enabled</p>
        </div>
        <button className="bg-gray-700 text-white rounded-2xl p-3 hover:bg-gray-600 transition-all border border-gray-600 shadow-lg">
          <Settings size={20} />
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="widgets">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="grid grid-cols-1 gap-4">
              {widgets.map((id, index) => (
                <Draggable key={id} draggableId={id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`transition-all ${snapshot.isDragging ? 'scale-105 z-50' : ''}`}
                    >
                      <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl p-1 border border-transparent hover:border-blue-500/20 transition-all">
                        <div className="flex items-center justify-between px-4 py-2">
                          <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{getTitle(id)}</span>
                          <div {...provided.dragHandleProps} className="p-1 hover:bg-gray-700 rounded-lg cursor-grab active:cursor-grabbing">
                            <Move size={14} className="text-gray-600" />
                          </div>
                        </div>
                        {renderWidget(id)}
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  )
}
