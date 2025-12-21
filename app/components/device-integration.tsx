'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Watch, Smartphone, Activity, Bluetooth, Wifi, CheckCircle2 } from 'lucide-react'

const availableDevices = [
  { name: 'Fitbit Sense 2', icon: Watch, type: 'Wearable' },
  { name: 'Apple Watch Ultra', icon: Watch, type: 'Wearable' },
  { name: 'Garmin Fenix 7', icon: Watch, type: 'Wearable' },
  { name: 'Google Pixel Watch', icon: Watch, type: 'Wearable' },
  { name: 'Oura Ring Gen 3', icon: Activity, type: 'Wearable' },
  { name: 'Samsung Galaxy Watch', icon: Watch, type: 'Wearable' },
]

export default function DeviceIntegration() {
  const [connectedDevices, setConnectedDevices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDevices()
  }, [])

  const fetchDevices = async () => {
    try {
      const res = await fetch('/api/devices')
      const data = await res.json()
      setConnectedDevices(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Failed to fetch devices:', err)
      setConnectedDevices([])
    } finally {
      setLoading(false)
    }
  }

  const toggleDevice = async (device: any) => {
    try {
      const res = await fetch('/api/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: device.name, type: device.type })
      })
      if (res.ok) {
        fetchDevices()
      }
    } catch (err) {
      console.error('Failed to toggle device:', err)
    }
  }

  const isConnected = (name: string) => connectedDevices.some(d => d.name === name)

  return (
    <div className="bg-gray-800 rounded-3xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">
          Neural Sync
        </h2>
        <div className="flex gap-2">
          <Bluetooth size={14} className="text-blue-500 animate-pulse" />
          <Wifi size={14} className="text-green-500" />
        </div>
      </div>
      <p className="text-gray-400 text-xs mb-6 font-medium">Connect your biometric hardware for real-time performance streaming.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {availableDevices.map((device, index) => (
          <motion.button
            key={device.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            onClick={() => toggleDevice(device)}
            className={`relative group flex items-center p-4 rounded-2xl border-2 transition-all overflow-hidden ${isConnected(device.name)
              ? 'bg-blue-600/10 border-blue-500/50 shadow-lg shadow-blue-500/10'
              : 'bg-gray-700/30 border-gray-600/50 hover:border-gray-500 text-gray-400 hover:text-gray-200'
              }`}
          >
            {isConnected(device.name) && (
              <motion.div
                layoutId="active-bg"
                className="absolute inset-0 bg-blue-500/10 z-0"
              />
            )}

            <div className={`relative z-10 p-2 rounded-xl mr-3 ${isConnected(device.name) ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-600/50 text-gray-500'
              }`}>
              <device.icon size={20} />
            </div>

            <div className="relative z-10 text-left">
              <p className={`text-xs font-bold leading-tight ${isConnected(device.name) ? 'text-white' : ''}`}>
                {device.name}
              </p>
              <p className="text-[10px] opacity-60 uppercase font-bold tracking-wider">{device.type}</p>
            </div>

            {isConnected(device.name) ? (
              <CheckCircle2 size={16} className="ml-auto text-blue-400 relative z-10" />
            ) : (
              <div className="ml-auto w-2 h-2 rounded-full bg-gray-600 relative z-10" />
            )}
          </motion.button>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center mr-3">
              <Smartphone size={20} className="text-gray-400" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">System Status</p>
              <p className="text-[10px] text-green-400 font-bold uppercase">All Nodes Operational</p>
            </div>
          </div>
          <button className="text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:text-blue-300 transition-colors">
            Full Diagnostic
          </button>
        </div>
      </div>
    </div>
  )
}
