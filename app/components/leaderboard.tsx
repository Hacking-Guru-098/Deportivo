'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Medal, Award } from 'lucide-react'

export default function Leaderboard() {
    const [data, setData] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/api/leaderboard')
            .then(res => res.json())
            .then(data => setData(Array.isArray(data) ? data : []))
            .catch(() => setData([]))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="text-white">Loading leaderboard...</div>

    return (
        <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-6 flex items-center bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">
                <Trophy className="text-yellow-400 mr-2" size={28} />
                Top Athletes
            </h2>
            <div className="space-y-4">
                {data.map((user, index) => (
                    <motion.div
                        key={user.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex items-center justify-between p-4 rounded-lg ${index === 0 ? 'bg-yellow-500/10 border border-yellow-500/50' : 'bg-gray-700'
                            }`}
                    >
                        <div className="flex items-center">
                            <span className="text-2xl font-bold w-8 text-gray-400">#{index + 1}</span>
                            <div className="ml-2">
                                <p className="font-semibold text-white">{user.name}</p>
                                <p className="text-xs text-gray-400">{user.workouts} workouts completed</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-lg font-bold text-blue-400">{user.score} pts</p>
                            {index === 0 && <Medal className="text-yellow-500 inline ml-1" size={16} />}
                            {index === 1 && <Medal className="text-gray-300 inline ml-1" size={16} />}
                            {index === 2 && <Medal className="text-amber-600 inline ml-1" size={16} />}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
