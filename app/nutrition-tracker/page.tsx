'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Utensils, Flame, Target, Info, Activity, PieChart as PieChartIcon, Clock, ChevronRight, Scale } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#a855f7']

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function NutritionTracker() {
  const [meals, setMeals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [newMeal, setNewMeal] = useState({ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 })

  useEffect(() => {
    fetchMeals()
  }, [])

  const fetchMeals = async () => {
    try {
      const res = await fetch('/api/nutrition')
      const data = await res.json()
      setMeals(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to fetch meals:', err)
      setMeals([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddMeal = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/nutrition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMeal)
      })
      if (res.ok) {
        setNewMeal({ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 })
        setShowForm(false)
        fetchMeals()
      }
    } catch (err) {
      console.error('Failed to add meal:', err)
    }
  }

  const handleDeleteMeal = async (id: string) => {
    try {
      const res = await fetch(`/api/nutrition/${id}`, {
        method: 'DELETE'
      })
      if (res.ok) {
        fetchMeals()
      }
    } catch (err) {
      console.error('Failed to delete meal:', err)
    }
  }

  const totalNutrients = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + (meal.calories || 0),
      protein: acc.protein + (meal.protein || 0),
      carbs: acc.carbs + (meal.carbs || 0),
      fat: acc.fat + (meal.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  )

  const macroData = [
    { name: 'Protein', value: totalNutrients.protein, color: '#3b82f6' },
    { name: 'Carbs', value: totalNutrients.carbs, color: '#10b981' },
    { name: 'Fat', value: totalNutrients.fat, color: '#f97316' },
  ]

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-950/30 p-6 md:p-12 relative overflow-hidden">
      {/* Dynamic BG elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <h1 className="text-6xl font-black text-white tracking-tighter mb-2">METABOLIC LAB</h1>
            <p className="text-[10px] font-black text-orange-400 uppercase tracking-[0.4em]">Real-time Nutrient Synthesis & Monitoring</p>
          </motion.div>

          <motion.div variants={fadeInUp} initial="initial" animate="animate" className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-2xl p-4 min-w-[120px]">
              <p className="text-[8px] font-black text-gray-500 uppercase mb-1">Total Cal</p>
              <p className="text-xl font-black text-white">{totalNutrients.calories}</p>
              <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="h-full bg-orange-500" />
              </div>
            </div>
            <div className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-2xl p-4 min-w-[120px]">
              <p className="text-[8px] font-black text-gray-500 uppercase mb-1">Protein</p>
              <p className="text-xl font-black text-white">{totalNutrients.protein}g</p>
              <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} className="h-full bg-blue-500" />
              </div>
            </div>
            <div className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-2xl p-4 min-w-[120px]">
              <p className="text-[8px] font-black text-gray-500 uppercase mb-1">Carbs</p>
              <p className="text-xl font-black text-white">{totalNutrients.carbs}g</p>
              <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '80%' }} className="h-full bg-green-500" />
              </div>
            </div>
            <div className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-2xl p-4 min-w-[120px]">
              <p className="text-[8px] font-black text-gray-500 uppercase mb-1">Fats</p>
              <p className="text-xl font-black text-white">{totalNutrients.fat}g</p>
              <div className="w-full bg-gray-700 h-1 mt-2 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '30%' }} className="h-full bg-orange-400" />
              </div>
            </div>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div variants={fadeInUp} initial="initial" animate="animate" className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center px-2">
              <h2 className="text-xl font-black text-white uppercase tracking-tight">Synthesis History</h2>
              <button
                onClick={() => setShowForm(true)}
                className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-orange-500/20 transition-all flex items-center"
              >
                <Plus size={14} className="mr-2" /> Inject Nutrient
              </button>
            </div>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              {meals.length === 0 && <p className="text-gray-500 text-center py-20 italic">No metabolic inputs recorded for this cycle.</p>}
              {meals.map((meal, index) => (
                <motion.div
                  key={meal.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-[32px] p-6 flex flex-col md:flex-row items-center justify-between group hover:border-orange-500/30 transition-all shadow-xl"
                >
                  <div className="flex items-center gap-6 mb-4 md:mb-0">
                    <div className="bg-orange-500/10 text-orange-400 p-4 rounded-2xl border border-orange-500/20 group-hover:rotate-12 transition-transform">
                      <Utensils size={24} />
                    </div>
                    <div>
                      <p className="text-lg font-black text-white mb-1">{meal.name}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[8px] font-black bg-gray-900 border border-gray-700 px-2 py-1 rounded-lg text-orange-400 uppercase tracking-widest">{meal.calories} kcal</span>
                        <span className="text-[8px] font-black bg-gray-900 border border-gray-700 px-2 py-1 rounded-lg text-blue-400 uppercase tracking-widest">P: {meal.protein}g</span>
                        <span className="text-[8px] font-black bg-gray-900 border border-gray-700 px-2 py-1 rounded-lg text-green-400 uppercase tracking-widest">C: {meal.carbs}g</span>
                        <span className="text-[8px] font-black bg-gray-900 border border-gray-700 px-2 py-1 rounded-lg text-orange-300 uppercase tracking-widest">F: {meal.fat}g</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-gray-600 uppercase flex items-center"><Clock size={12} className="mr-1.5" /> Logged {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <button
                      onClick={() => handleDeleteMeal(meal.id)}
                      className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} initial="initial" animate="animate" className="bg-gray-800/40 border border-gray-700 backdrop-blur-md rounded-[40px] p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-black text-white tracking-tighter">Molecular Balance</h2>
                <p className="text-[8px] font-bold text-orange-400 uppercase tracking-widest">Macro-distribution Analysis</p>
              </div>
              <PieChartIcon className="text-orange-500" size={20} />
            </div>

            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={macroData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {macroData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px' }}
                    itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    align="center"
                    iconType="circle"
                    formatter={(value) => <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-700 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-gray-500 uppercase">Metabolic Load</span>
                <span className="text-xs font-black text-white">OPTIMIZED</span>
              </div>
              <div className="w-full bg-gray-900 rounded-full h-1.5 relative overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  className="h-full bg-gradient-to-r from-orange-600 to-yellow-400"
                />
              </div>
              <p className="text-[9px] text-gray-500 italic leading-tight">Current nutrient levels are within optimal synthesis range for the active cycle.</p>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            >
              <div className="bg-gray-900 border border-gray-700 w-full max-w-2xl rounded-[40px] shadow-2xl p-10 relative">
                <button
                  onClick={() => setShowForm(false)}
                  className="absolute top-8 right-8 p-3 bg-gray-800 rounded-2xl hover:bg-gray-700 transition-colors"
                >
                  <X size={24} />
                </button>

                <h2 className="text-4xl font-black text-white mb-8 tracking-tighter">NUTRIENT INJECTION</h2>

                <form onSubmit={handleAddMeal} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Nutrient Label</label>
                    <input
                      type="text"
                      value={newMeal.name}
                      onChange={(e) => setNewMeal({ ...newMeal, name: e.target.value })}
                      className="w-full bg-gray-800 border-2 border-transparent focus:border-orange-500 rounded-2xl p-4 text-white outline-none transition-all"
                      required
                      placeholder="E.g. Amino-Load Protein Shake"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Caloric Intensity</label>
                      <input
                        type="number"
                        value={newMeal.calories}
                        onChange={(e) => setNewMeal({ ...newMeal, calories: parseInt(e.target.value) })}
                        className="w-full bg-gray-800 border-2 border-transparent focus:border-orange-500 rounded-2xl p-4 text-white outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Protein Synthesis (G)</label>
                      <input
                        type="number"
                        value={newMeal.protein}
                        onChange={(e) => setNewMeal({ ...newMeal, protein: parseInt(e.target.value) })}
                        className="w-full bg-gray-800 border-2 border-transparent focus:border-orange-500 rounded-2xl p-4 text-white outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Carbohydrate Load (G)</label>
                      <input
                        type="number"
                        value={newMeal.carbs}
                        onChange={(e) => setNewMeal({ ...newMeal, carbs: parseInt(e.target.value) })}
                        className="w-full bg-gray-800 border-2 border-transparent focus:border-orange-500 rounded-2xl p-4 text-white outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Lipid Concentration (G)</label>
                      <input
                        type="number"
                        value={newMeal.fat}
                        onChange={(e) => setNewMeal({ ...newMeal, fat: parseInt(e.target.value) })}
                        className="w-full bg-gray-800 border-2 border-transparent focus:border-orange-500 rounded-2xl p-4 text-white outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 py-4 bg-gray-800 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:bg-gray-700"
                    >
                      Abort Cycle
                    </button>
                    <button type="submit" className="flex-1 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-orange-500/40 hover:scale-[1.02]">
                      Execute Injection
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
          background: #f97316;
        }
      `}</style>
    </div>
  )
}
