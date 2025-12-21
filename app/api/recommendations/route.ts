import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        // Get user's recent workouts to suggest something new or focused
        const recentWorkouts = await prisma.workout.findMany({
            take: 5,
            orderBy: { date: 'desc' }
        })

        const recommendations = [
            {
                name: 'HIIT Cardio Blast',
                duration: 30,
                intensity: 'High',
                exercises: ['Burpees', 'Mountain Climbers', 'Jump Squats', 'High Knees'],
                type: 'Cardio'
            },
            {
                name: 'Lower Body Strength',
                duration: 50,
                intensity: 'High',
                exercises: ['Goblet Squats', 'Lunges', 'Romanian Deadlifts', 'Calf Raises'],
                type: 'Strength'
            },
            {
                name: 'Upper Body Power',
                duration: 45,
                intensity: 'Medium',
                exercises: ['Push-ups', 'Pull-ups', 'Shoulder Press', 'Dumbbell Rows'],
                type: 'Strength'
            },
            {
                name: 'Mobility & Recovery',
                duration: 25,
                intensity: 'Low',
                exercises: ['Dynamic Stretching', 'Foam Rolling', 'Cat-Cow', 'Child\'s Pose'],
                type: 'Recovery'
            }
        ]

        // Simple pick: if they haven't worked out in 2 days, suggest HIIT. 
        // If they have many workouts, suggest Recovery.
        let selected;
        if (recentWorkouts.length > 3) {
            selected = recommendations[3] // Recovery
        } else if (recentWorkouts.length === 0) {
            selected = recommendations[0] // HIIT to start
        } else {
            selected = recommendations[Math.floor(Math.random() * (recommendations.length - 1))]
        }

        return NextResponse.json(selected)
    } catch (error: any) {
        console.error('Recommendations GET error:', error)
        return NextResponse.json({ error: error.message || 'Failed to get recommendations' }, { status: 500 })
    }
}
