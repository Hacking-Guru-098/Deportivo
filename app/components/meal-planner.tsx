'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Utensils, ChevronRight, Plus, Flame, Target, Info } from 'lucide-react'

type Recipe = {
  id: number
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  instructions: string
}

const suggestedRecipes: Recipe[] = [
  {
    id: 1,
    name: 'Grilled Chicken & Avocado',
    calories: 450,
    protein: 40,
    carbs: 10,
    fat: 25,
    instructions: 'Season chicken with salt, pepper, and lime. Grill for 6 mins per side. Serve with sliced avocado.'
  },
  {
    id: 2,
    name: 'Overnight Oats with Berries',
    calories: 320,
    protein: 15,
    carbs: 45,
    fat: 8,
    instructions: 'Mix chia seeds, oats, and almond milk. Let sit overnight. Top with blueberries and honey.'
  },
  {
    id: 3,
    name: 'Seared Salmon & Asparagus',
    calories: 500,
    protein: 35,
    carbs: 12,
    fat: 28,
    instructions: 'Pan sear salmon in olive oil. Sauté asparagus with garlic. Serve with lemon slices.'
  },
  {
    id: 4,
    name: 'Quinoa Power Bowl',
    calories: 380,
    protein: 18,
    carbs: 55,
    fat: 12,
    instructions: 'Cook quinoa. Add chickpeas, spinach, cucumber, and tahini dressing.'
  },
]

export default function MealPlanner() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [isLogging, setIsLogging] = useState(false)

  const logMeal = async (recipe: Recipe) => {
    setIsLogging(true)
    try {
      const res = await fetch('/api/nutrition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: recipe.name,
          calories: recipe.calories,
          protein: recipe.protein,
          carbs: recipe.carbs,
          fat: recipe.fat,
          date: new Date().toISOString().split('T')[0]
        })
      })
      if (res.ok) {
        alert(`${recipe.name} has been logged to your nutrition tracker!`)
      }
    } catch (err) {
      console.error('Failed to log meal:', err)
    } finally {
      setIsLogging(false)
    }
  }

  return (
    <div className="bg-gray-800 rounded-3xl p-6 border border-gray-700 shadow-xl h-full">
      <div className="flex items-center mb-6">
        <div className="bg-orange-500/20 p-2 rounded-xl mr-3">
          <Utensils className="text-orange-400" size={20} />
        </div>
        <h2 className="text-2xl font-bold text-white">Culinary Lab</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4">Optimized Protocols</h3>
          <div className="space-y-2">
            {suggestedRecipes.map((recipe, index) => (
              <motion.button
                key={recipe.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedRecipe(recipe)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group ${selectedRecipe?.id === recipe.id
                    ? 'bg-orange-500/10 border-orange-500/50'
                    : 'bg-gray-700/30 border-gray-600/50 hover:bg-gray-700/50 hover:border-gray-500'
                  }`}
              >
                <div>
                  <p className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">{recipe.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5 font-bold uppercase tracking-tighter">{recipe.calories} kcal | {recipe.protein}g Protein</p>
                </div>
                <ChevronRight size={18} className={selectedRecipe?.id === recipe.id ? 'text-orange-400' : 'text-gray-600'} />
              </motion.button>
            ))}
          </div>
        </div>

        <div className="relative min-h-[300px]">
          <AnimatePresence mode="wait">
            {selectedRecipe ? (
              <motion.div
                key={selectedRecipe.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-gray-900/40 rounded-2xl p-5 border border-gray-700 h-full flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-black text-white leading-tight">{selectedRecipe.name}</h3>
                  <div className="p-2 bg-orange-500/10 rounded-lg">
                    <Flame size={20} className="text-orange-400" />
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 mb-6">
                  <div className="bg-gray-800 p-2 rounded-xl text-center">
                    <p className="text-[8px] text-gray-500 font-bold uppercase">Cals</p>
                    <p className="text-xs font-bold text-white">{selectedRecipe.calories}</p>
                  </div>
                  <div className="bg-gray-800 p-2 rounded-xl text-center">
                    <p className="text-[8px] text-gray-500 font-bold uppercase">Prot</p>
                    <p className="text-xs font-bold text-white">{selectedRecipe.protein}g</p>
                  </div>
                  <div className="bg-gray-800 p-2 rounded-xl text-center">
                    <p className="text-[8px] text-gray-500 font-bold uppercase">Carb</p>
                    <p className="text-xs font-bold text-white">{selectedRecipe.carbs}g</p>
                  </div>
                  <div className="bg-gray-800 p-2 rounded-xl text-center">
                    <p className="text-[8px] text-gray-500 font-bold uppercase">Fat</p>
                    <p className="text-xs font-bold text-white">{selectedRecipe.fat}g</p>
                  </div>
                </div>

                <div className="flex-grow">
                  <div className="flex items-center text-[10px] text-orange-400 font-bold uppercase tracking-widest mb-2">
                    <Info size={12} className="mr-1" /> Preparation Guide
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed italic">
                    "{selectedRecipe.instructions}"
                  </p>
                </div>

                <button
                  onClick={() => logMeal(selectedRecipe)}
                  disabled={isLogging}
                  className="mt-6 w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold py-3 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  <Plus size={18} className="mr-2" />
                  {isLogging ? 'Processing...' : 'Log to Metabolism'}
                </button>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-700 rounded-3xl p-10 text-center">
                <div className="bg-gray-700/50 p-4 rounded-full mb-4">
                  <Utensils size={32} className="text-gray-600" />
                </div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Awaiting Recipe Selection</p>
                <p className="text-[10px] text-gray-600 mt-2 max-w-[180px]">Select a nutrition protocol from the left to view detailed metrics and instructions.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
