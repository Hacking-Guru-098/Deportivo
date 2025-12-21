'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CalendarIcon, Clock, Plus, Trash2 } from 'lucide-react'

type Event = {
  id: string
  title: string
  date: string
  time: string
}

export default function CalendarIntegration() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '08:00',
  })

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/events')
      const data = await res.json()
      setEvents(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to fetch events:', err)
      setEvents([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEvent)
      })
      if (res.ok) {
        setNewEvent({ title: '', date: new Date().toISOString().split('T')[0], time: '08:00' })
        setShowForm(false)
        fetchEvents()
      }
    } catch (err) {
      console.error('Failed to add event:', err)
    }
  }

  if (loading) return <div className="text-gray-400">Loading calendar...</div>

  return (
    <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">
          Training Schedule
        </h2>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowForm(!showForm)}
          className="p-2 bg-blue-500 text-white rounded-full shadow-lg shadow-blue-500/20"
        >
          <Plus size={20} />
        </motion.button>
      </div>

      <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
        {events.length === 0 && (
          <div className="text-center py-10">
            <CalendarIcon size={48} className="mx-auto text-gray-700 mb-2" />
            <p className="text-gray-500 text-sm">No upcoming events scheduled.</p>
          </div>
        )}
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="bg-gray-700/30 border border-gray-600/50 rounded-xl p-4 flex items-center justify-between group hover:border-blue-500/30 transition-all"
          >
            <div className="flex items-center">
              <div className="bg-blue-500/10 text-blue-400 rounded-xl p-3 mr-4 border border-blue-500/20">
                <CalendarIcon size={20} />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">{event.title}</h3>
                <div className="flex items-center text-[10px] text-gray-400 mt-1 uppercase tracking-wider">
                  <span className="font-bold text-blue-400 mr-2">{new Date(event.date).toLocaleDateString()}</span>
                  <span className="flex items-center"><Clock size={10} className="mr-1" /> {event.time}</span>
                </div>
              </div>
            </div>
            {/* Could add a delete button here later */}
          </motion.div>
        ))}
      </div>

      {showForm && (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="mt-6 bg-gray-900/50 border border-blue-500/20 rounded-2xl p-4"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Event Name</label>
              <input
                type="text"
                placeholder="Morning Sprint..."
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Date</label>
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Time</label>
                <input
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-sm text-white focus:border-blue-500 outline-none transition-all"
                  required
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 py-3 bg-gray-700 text-gray-300 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20"
              >
                Schedule
              </button>
            </div>
          </div>
        </motion.form>
      )}
    </div>
  )
}
