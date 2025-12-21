'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Camera, Plus, Ruler } from 'lucide-react'

type Measurement = {
  id?: string
  date: string
  weight: number
  bodyFat: number
  muscleMass: number
}

export default function ProgressTracker() {
  const [measurements, setMeasurements] = useState<Measurement[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [newMeasurement, setNewMeasurement] = useState<Measurement>({
    date: new Date().toISOString().split('T')[0],
    weight: 0,
    bodyFat: 0,
    muscleMass: 0,
  })

  useEffect(() => {
    fetchMeasurements()
  }, [])

  const fetchMeasurements = async () => {
    try {
      const res = await fetch('/api/measurements')
      const data = await res.json()
      setMeasurements(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to fetch measurements:', err)
      setMeasurements([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/measurements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMeasurement)
      })
      if (res.ok) {
        setShowForm(false)
        setNewMeasurement({
          date: new Date().toISOString().split('T')[0],
          weight: 0,
          bodyFat: 0,
          muscleMass: 0,
        })
        fetchMeasurements()
      }
    } catch (err) {
      console.error('Failed to save measurement:', err)
    }
  }

  if (loading) return <div className="p-4 text-gray-400">Loading progress...</div>

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">
        Progress Tracker
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-3">Progress Photos</h3>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((photo) => (
              <div key={photo} className="aspect-square bg-gray-700 rounded-lg flex items-center justify-center border border-gray-600 hover:border-blue-500 transition-colors cursor-pointer group">
                <Camera size={24} className="text-gray-500 group-hover:text-blue-400 transition-colors" />
              </div>
            ))}
          </div>
          <button className="w-full mt-4 bg-blue-500/10 text-blue-400 border border-blue-500/50 rounded-lg px-4 py-3 hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center font-semibold">
            <Plus size={20} className="mr-2" />
            Add New Photo
          </button>
        </div>
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xl font-semibold">Body Measurements</h3>
            <button
              onClick={() => setShowForm(!showForm)}
              className="p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors"
            >
              <Plus size={20} className={showForm ? 'rotate-45 transition-transform' : 'transition-transform'} />
            </button>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {measurements.length === 0 && <p className="text-gray-500 text-center py-4">No measurements yet.</p>}
            {measurements.map((measurement, index) => (
              <motion.div
                key={measurement.id || index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-gray-700/50 border border-gray-600 rounded-xl p-4 hover:border-blue-500/50 transition-colors"
              >
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-wider">{new Date(measurement.date).toLocaleDateString()}</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-[10px] text-gray-400 uppercase">Weight</p>
                    <p className="font-bold text-white">{measurement.weight}<span className="text-[10px] ml-0.5">lbs</span></p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-gray-400 uppercase">Body Fat</p>
                    <p className="font-bold text-white">{measurement.bodyFat}<span className="text-[10px] ml-0.5">%</span></p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-gray-400 uppercase">Muscle</p>
                    <p className="font-bold text-white">{measurement.muscleMass}<span className="text-[10px] ml-0.5">lbs</span></p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              onSubmit={handleSubmit}
              className="mt-4 bg-gray-700 border border-blue-500/30 rounded-xl p-4 overflow-hidden"
            >
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="col-span-3">
                  <label className="block text-xs font-medium text-gray-400 mb-1">Date</label>
                  <input
                    type="date"
                    value={newMeasurement.date}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, date: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg p-2 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1 flex items-center">
                    Weight
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={newMeasurement.weight}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, weight: parseFloat(e.target.value) })}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg p-2 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">Body Fat%</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newMeasurement.bodyFat}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, bodyFat: parseFloat(e.target.value) })}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg p-2 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">Muscle lbs</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newMeasurement.muscleMass}
                    onChange={(e) => setNewMeasurement({ ...newMeasurement, muscleMass: parseFloat(e.target.value) })}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg p-2 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2 bg-gray-600 rounded-lg text-xs font-bold uppercase transition-colors hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 rounded-lg text-xs font-bold uppercase transition-all hover:bg-blue-500 shadow-lg shadow-blue-500/20">
                  Save
                </button>
              </div>
            </motion.form>
          )}
        </div>
      </div>
    </div>
  )
}
