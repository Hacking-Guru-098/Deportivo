'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Dumbbell, Heart, Brain, Zap, Utensils, Activity, TrendingUp, Battery, BarChart, Bot } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Footer from './components/Footer'

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const data = [
  { name: 'Jan', Performance: 4000, Recovery: 2400 },
  { name: 'Feb', Performance: 3000, Recovery: 1398 },
  { name: 'Mar', Performance: 2000, Recovery: 9800 },
  { name: 'Apr', Performance: 2780, Recovery: 3908 },
  { name: 'May', Performance: 1890, Recovery: 4800 },
  { name: 'Jun', Performance: 2390, Recovery: 3800 },
  { name: 'Jul', Performance: 3490, Recovery: 4300 },
]

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Hero Section */}
      <section className="flex min-h-screen flex-col items-center justify-center p-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.h1 
            className="text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Futuristic Sports Platform
          </motion.h1>
          <motion.p 
            className="text-xl mb-12 max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Experience the next generation of sports and fitness tracking. Elevate your performance with cutting-edge technology and personalized insights.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link href="/workout-planner" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full text-lg transition-colors duration-300">
              Go to Workout Planner
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400"
            {...fadeIn}
          >
            Our Mission
          </motion.h2>
          <motion.p 
            className="text-xl text-center mb-16 max-w-3xl mx-auto"
            {...fadeIn}
          >
            We empower athletes and fitness enthusiasts to reach their full potential through cutting-edge technology, personalized training, and a supportive community.
          </motion.p>
          <div className="flex flex-wrap justify-center">
            {[
              { icon: Heart, title: 'Health Basics', description: 'Build a strong foundation' },
              { icon: Dumbbell, title: 'Strength Training', description: 'Develop power and endurance' },
              { icon: Brain, title: 'Mental Conditioning', description: 'Sharpen your focus' },
              { icon: Zap, title: 'Peak Performance', description: 'Achieve your full potential' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-gray-700 rounded-lg p-6 h-full flex flex-col items-center text-center">
                  <item.icon size={48} className="mb-4 text-blue-400" />
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400"
            {...fadeIn}
          >
            Features
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Utensils, title: 'Customized Diet Plans', description: 'Tailored nutrition to fuel your performance' },
              { icon: Activity, title: 'Workout Plans', description: 'Personalized training programs for your goals' },
              { icon: TrendingUp, title: 'Performance Analytics', description: 'Track and analyze your progress in real-time' },
              { icon: Battery, title: 'Recovery Tools', description: 'Optimize your rest and recuperation' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800 rounded-lg p-6 flex flex-col items-center text-center group"
              >
                <div className="mb-4 p-3 rounded-full bg-blue-500 bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300">
                  <feature.icon size={32} className="text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics and AI Integration Section */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400"
            {...fadeIn}
          >
            Analytics and AI Integration
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-900 rounded-lg p-6"
            >
              <h3 className="text-2xl font-semibold mb-4 text-blue-400">Performance Analytics</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#333', border: 'none' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="Performance" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="Recovery" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-900 rounded-lg p-6"
            >
              <h3 className="text-2xl font-semibold mb-4 text-green-400">AI-Powered Insights</h3>
              <p className="text-gray-300 mb-4">
                Our advanced AI algorithms analyze your performance data to provide personalized insights and recommendations, helping you optimize your training and recovery strategies.
              </p>
              <div className="flex items-center mb-4">
                <Bot size={24} className="text-green-400 mr-2" />
                <span className="text-lg font-semibold">Personalized Recommendations</span>
              </div>
              <div className="flex items-center mb-4">
                <BarChart size={24} className="text-green-400 mr-2" />
                <span className="text-lg font-semibold">Trend Analysis</span>
              </div>
              <div className="flex items-center">
                <Activity size={24} className="text-green-400 mr-2" />
                <span className="text-lg font-semibold">Performance Predictions</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore More Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400"
            {...fadeIn}
          >
            Explore More
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Dashboard', description: 'View your personalized fitness dashboard', href: '/dashboard' },
              { title: 'Workout Planner', description: 'Plan and track your workouts', href: '/workout-planner' },
              { title: 'Nutrition Tracker', description: 'Monitor your daily nutrition intake', href: '/nutrition-tracker' },
              { title: 'Community', description: 'Connect with other users, share achievements, and get help', href: '/community' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={item.href} className="block bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors">
                  <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

