'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Calendar, Dumbbell, Clock, ChevronLeft, ChevronRight, Star, TrendingUp, Filter, LayoutGrid, List as ListIcon, PieChart, Activity } from 'lucide-react'
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

type Exercise = {
  id: string
  name: string
  sets: number
  reps: number
  weight: number
}

type Workout = {
  id: string | number
  title: string
  exercises: Exercise[]
  date: string
  rating: number
  duration: number
}

type WorkoutTemplate = {
  id: string | number
  title: string
  exercises: Exercise[]
}

const exerciseLibrary: Exercise[] = [
  { id: 'squat', name: 'Squat', sets: 3, reps: 10, weight: 100 },
  { id: 'bench-press', name: 'Bench Press', sets: 3, reps: 8, weight: 135 },
  { id: 'deadlift', name: 'Deadlift', sets: 3, reps: 5, weight: 185 },
  { id: 'pull-up', name: 'Pull-up', sets: 3, reps: 8, weight: 0 },
  { id: 'shoulder-press', name: 'Shoulder Press', sets: 3, reps: 10, weight: 65 },
]

const workoutTemplates: WorkoutTemplate[] = [
  {
    id: 1,
    title: 'Full Body Protocol',
    exercises: [
      { id: 'squat', name: 'Squat', sets: 3, reps: 10, weight: 100 },
      { id: 'bench-press', name: 'Bench Press', sets: 3, reps: 8, weight: 135 },
      { id: 'deadlift', name: 'Deadlift', sets: 3, reps: 5, weight: 185 },
    ],
  },
  {
    id: 2,
    title: 'Upper Body Focus',
    exercises: [
      { id: 'bench-press', name: 'Bench Press', sets: 4, reps: 8, weight: 135 },
      { id: 'pull-up', name: 'Pull-up', sets: 3, reps: 8, weight: 0 },
      { id: 'shoulder-press', name: 'Shoulder Press', sets: 3, reps: 10, weight: 65 },
    ],
  },
]

const WorkoutStatistics = ({ workouts }: { workouts: Workout[] }) => {
  const totalWorkouts = workouts.length
  const averageRating = workouts.reduce((sum, workout) => sum + workout.rating, 0) / totalWorkouts || 0
  const totalDuration = workouts.reduce((sum, workout) => sum + workout.duration, 0)

  const stats = [
    { label: 'Total Sessions', value: totalWorkouts, icon: Activity, color: 'blue' },
    { label: 'Avg Rating', value: averageRating.toFixed(1), icon: Star, color: 'yellow' },
    { label: 'Time Invested', value: `${totalDuration}m`, icon: Clock, color: 'green' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-3xl p-6 relative overflow-hidden group"
        >
          <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-${stat.color}-400`}>
            <stat.icon size={80} />
          </div>
          <div className="relative z-10">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-4xl font-black text-white">{stat.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

const ProgressTracker = ({ workouts }: { workouts: Workout[] }) => {
  const progressData = workouts
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(workout => ({
      date: new Date(workout.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      totalWeight: workout.exercises.reduce((sum, exercise) => sum + exercise.sets * exercise.reps * exercise.weight, 0)
    }))

  return (
    <div className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-3xl p-8 mb-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tighter">Growth Analytics</h2>
          <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Total Weight Lifted per Session</p>
        </div>
        <TrendingUp className="text-blue-500" size={24} />
      </div>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={progressData}>
            <defs>
              <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis dataKey="date" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px' }}
              itemStyle={{ color: '#3b82f6' }}
            />
            <Area type="monotone" dataKey="totalWeight" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function WorkoutPlanner() {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [newWorkout, setNewWorkout] = useState<Workout>({
    id: '0',
    title: '',
    exercises: [],
    date: new Date().toISOString().split('T')[0],
    rating: 0,
    duration: 0,
  })
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [view, setView] = useState<'calendar' | 'list' | 'stats'>('list')

  useEffect(() => {
    fetchWorkouts()
  }, [])

  const fetchWorkouts = async () => {
    try {
      const res = await fetch('/api/workouts')
      const data = await res.json()
      setWorkouts(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to fetch workouts:', err)
      setWorkouts([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddWorkout = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/workouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newWorkout)
      })
      if (res.ok) {
        setNewWorkout({
          id: '0',
          title: '',
          exercises: [],
          date: new Date().toISOString().split('T')[0],
          rating: 0,
          duration: 0,
        })
        setShowForm(false)
        fetchWorkouts()
      }
    } catch (err) {
      console.error('Failed to add workout:', err)
    }
  }

  const handleDeleteWorkout = async (id: string | number) => {
    try {
      const res = await fetch(`/api/workouts/${id}`, {
        method: 'DELETE'
      })
      if (res.ok) {
        fetchWorkouts()
      }
    } catch (err) {
      console.error('Failed to delete workout:', err)
    }
  }

  const handleAddExercise = (exercise: Exercise) => {
    setNewWorkout({
      ...newWorkout,
      exercises: [...newWorkout.exercises, { ...exercise, id: Date.now().toString() }],
    })
  }

  const handleRemoveExercise = (id: string) => {
    setNewWorkout({
      ...newWorkout,
      exercises: newWorkout.exercises.filter((exercise) => exercise.id !== id),
    })
  }

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return
    const exercises = Array.from(newWorkout.exercises)
    const [reorderedItem] = exercises.splice(result.source.index, 1)
    exercises.splice(result.destination.index, 0, reorderedItem)
    setNewWorkout({ ...newWorkout, exercises })
  }

  const handleApplyTemplate = (template: WorkoutTemplate) => {
    setNewWorkout({
      ...newWorkout,
      title: template.title,
      exercises: template.exercises.map(exercise => ({ ...exercise, id: Date.now().toString() })),
    })
  }

  const handleRateWorkout = async (id: string | number, rating: number) => {
    try {
      const res = await fetch(`/api/workouts/${id}/rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating })
      })
      if (res.ok) {
        fetchWorkouts()
      }
    } catch (err) {
      console.error('Failed to rate workout:', err)
    }
  }

  const renderCalendar = () => {
    const startDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
    const endDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0)
    const days = []

    // Add empty slots for the first day of month
    const firstDay = startDate.getDay()
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 bg-transparent" />)
    }

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const date = new Date(d)
      const dateString = date.toISOString().split('T')[0]
      const dayWorkouts = workouts.filter(workout => workout.date === dateString)
      const isToday = new Date().toISOString().split('T')[0] === dateString

      days.push(
        <div
          key={dateString}
          className={`h-24 p-2 border border-gray-800 transition-all hover:bg-white/5 relative group ${isToday ? 'bg-blue-500/5 border-blue-500/20' : ''}`}
        >
          <div className={`text-[10px] font-black ${isToday ? 'text-blue-400' : 'text-gray-600'} mb-1`}>{date.getDate()}</div>
          <div className="space-y-1">
            {dayWorkouts.map(workout => (
              <div key={workout.id} className="text-[10px] bg-blue-500 text-white px-1 py-0.5 rounded-sm line-clamp-1 border-l-2 border-white/30">
                {workout.title}
              </div>
            ))}
          </div>
        </div>
      )
    }

    return (
      <div className="bg-gray-800/40 border border-gray-700 rounded-3xl p-6 backdrop-blur-md">
        <div className="grid grid-cols-7 mb-4">
          {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
            <div key={day} className="text-[10px] font-black text-gray-500 text-center tracking-widest">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 border-t border-l border-gray-800 border-collapse">
          {days}
        </div>
      </div>
    )
  }

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-blue-950 p-6 md:p-12 relative overflow-hidden">
      {/* Background visual elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <h1 className="text-6xl font-black text-white tracking-tighter mb-2">TRAINING OS</h1>
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">Advanced Biometric Planning Module</p>
          </motion.div>

          <motion.div variants={fadeInUp} initial="initial" animate="animate" className="flex bg-gray-800/50 backdrop-blur-xl p-1.5 rounded-2xl border border-gray-700 shadow-2xl">
            {[
              { id: 'list', icon: ListIcon, label: 'Feed' },
              { id: 'calendar', icon: Calendar, label: 'Schedule' },
              { id: 'stats', icon: PieChart, label: 'Metrics' }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setView(opt.id as any)}
                className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold transition-all ${view === opt.id ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                <opt.icon size={16} className="mr-2" />
                {opt.label}
              </button>
            ))}
          </motion.div>
        </header>

        <main>
          {view === 'calendar' && (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="flex items-center justify-between mb-6 px-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))}
                    className="p-2 bg-gray-800 rounded-xl border border-gray-700 hover:bg-gray-700 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <span className="text-xl font-black text-white tracking-tight uppercase">
                    {selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </span>
                  <button
                    onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))}
                    className="p-2 bg-gray-800 rounded-xl border border-gray-700 hover:bg-gray-700 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all flex items-center"
                >
                  <Plus size={18} className="mr-2" /> Schedule Protocol
                </button>
              </div>
              {renderCalendar()}
            </motion.div>
          )}

          {view === 'list' && (
            <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex justify-between items-center mb-2 px-2">
                  <h2 className="text-xl font-black text-white uppercase tracking-tight">Active Schedule</h2>
                  {!showForm && (
                    <button
                      onClick={() => setShowForm(true)}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-500/20 transition-all flex items-center"
                    >
                      <Plus size={14} className="mr-2" /> Log New session
                    </button>
                  )}
                </div>

                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                  {workouts.length === 0 && <p className="text-gray-500 text-center py-20 italic">No protocols logged in your history.</p>}
                  {workouts.map((workout, index) => (
                    <motion.div
                      key={workout.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between group hover:border-blue-500/30 transition-all shadow-xl"
                    >
                      <div className="flex items-center gap-6 mb-4 md:mb-0">
                        <div className="bg-blue-500/10 text-blue-400 p-4 rounded-2xl border border-blue-500/20 group-hover:scale-110 transition-transform">
                          <Dumbbell size={24} />
                        </div>
                        <div>
                          <p className="text-lg font-black text-white mb-1">{workout.title}</p>
                          <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                            <span className="flex items-center"><Calendar size={12} className="mr-1.5 text-blue-500" /> {new Date(workout.date).toLocaleDateString()}</span>
                            <span className="flex items-center"><Clock size={12} className="mr-1.5 text-green-500" /> {workout.duration} Min</span>
                            <span className="flex items-center"><Activity size={12} className="mr-1.5 text-red-500" /> {workout.exercises.length} Exercises</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="flex items-center bg-gray-900/50 p-2 rounded-xl border border-gray-700">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={16}
                              className={`cursor-pointer transition-colors ${star <= workout.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-700'}`}
                              onClick={() => handleRateWorkout(workout.id, star)}
                            />
                          ))}
                        </div>
                        <button
                          onClick={() => handleDeleteWorkout(workout.id)}
                          className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all order-first md:order-last"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {view === 'stats' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <WorkoutStatistics workouts={workouts} />
              <ProgressTracker workouts={workouts} />
            </motion.div>
          )}

          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
              >
                <div className="bg-gray-900 border border-gray-700 w-full max-w-4xl rounded-[40px] max-h-[90vh] overflow-y-auto shadow-2xl p-8 relative">
                  <button
                    onClick={() => setShowForm(false)}
                    className="absolute top-8 right-8 p-3 bg-gray-800 rounded-2xl hover:bg-gray-700 transition-colors"
                  >
                    <X size={24} />
                  </button>

                  <h2 className="text-4xl font-black text-white mb-8 tracking-tighter">INITIALIZE PROTOCOL</h2>

                  <form onSubmit={handleAddWorkout} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <div>
                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Protocol Title</label>
                        <input
                          type="text"
                          value={newWorkout.title}
                          onChange={(e) => setNewWorkout({ ...newWorkout, title: e.target.value })}
                          className="w-full bg-gray-800 border-2 border-transparent focus:border-blue-500 focus:bg-gray-800/50 rounded-2xl p-4 text-white outline-none transition-all"
                          required
                          placeholder="E.g. Metabolic Conditioning"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Execution Date</label>
                          <input
                            type="date"
                            value={newWorkout.date}
                            onChange={(e) => setNewWorkout({ ...newWorkout, date: e.target.value })}
                            className="w-full bg-gray-800 border-2 border-transparent focus:border-blue-500 rounded-2xl p-4 text-white outline-none"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Duration (MIN)</label>
                          <input
                            type="number"
                            value={newWorkout.duration}
                            onChange={(e) => setNewWorkout({ ...newWorkout, duration: parseInt(e.target.value) })}
                            className="w-full bg-gray-800 border-2 border-transparent focus:border-blue-500 rounded-2xl p-4 text-white outline-none"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4 ml-1">Pre-validated Templates</label>
                        <div className="grid grid-cols-1 gap-3">
                          {workoutTemplates.map((template) => (
                            <button
                              key={template.id}
                              type="button"
                              onClick={() => handleApplyTemplate(template)}
                              className="bg-gray-800 border border-gray-700 p-4 rounded-2xl text-left hover:border-blue-500 hover:bg-blue-500/5 transition-all text-sm font-bold flex justify-between items-center group"
                            >
                              {template.title}
                              <ChevronRight size={16} className="text-gray-600 group-hover:text-blue-400" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4 ml-1">Exercise Matrix</label>
                      <div className="bg-gray-800/50 rounded-3xl p-6 border border-gray-700 flex-grow mb-6 overflow-hidden flex flex-col">
                        <DragDropContext onDragEnd={handleDragEnd}>
                          <Droppable droppableId="exercises">
                            {(provided) => (
                              <ul {...provided.droppableProps} ref={provided.innerRef} className="space-y-3 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                                {newWorkout.exercises.length === 0 && <p className="text-gray-600 text-center text-xs py-10">Matrix empty. Add modules below.</p>}
                                {newWorkout.exercises.map((exercise, index) => (
                                  <Draggable key={exercise.id} draggableId={exercise.id} index={index}>
                                    {(provided) => (
                                      <li
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        className="bg-gray-800 p-4 rounded-2xl flex justify-between items-center border border-gray-700 group hover:border-blue-500/50 transition-all"
                                      >
                                        <div className="flex flex-col">
                                          <span className="text-xs font-black text-white">{exercise.name}</span>
                                          <span className="text-[10px] font-bold text-gray-500">{exercise.sets}x{exercise.reps} @ {exercise.weight}lbs</span>
                                        </div>
                                        <button type="button" onClick={() => handleRemoveExercise(exercise.id)} className="p-2 text-gray-600 hover:text-red-500 transition-colors">
                                          <X size={16} />
                                        </button>
                                      </li>
                                    )}
                                  </Draggable>
                                ))}
                                {provided.placeholder}
                              </ul>
                            )}
                          </Droppable>
                        </DragDropContext>

                        <div className="mt-6 pt-6 border-t border-gray-700">
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Library Injection</p>
                          <div className="grid grid-cols-2 gap-2">
                            {exerciseLibrary.map((exercise) => (
                              <button
                                key={exercise.id}
                                type="button"
                                onClick={() => handleAddExercise(exercise)}
                                className="bg-gray-700/50 p-2.5 rounded-xl border border-gray-600 text-left hover:border-blue-400 hover:text-blue-400 transition-all text-[10px] font-black uppercase tracking-tighter"
                              >
                                + {exercise.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setShowForm(false)}
                          className="flex-1 py-4 bg-gray-800 text-gray-400 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all hover:bg-gray-700"
                        >
                          Abort
                        </button>
                        <button type="submit" className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-blue-500/40 hover:scale-[1.02]">
                          Integrate
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3b82f6;
        }
      `}</style>
    </div>
  )
}
