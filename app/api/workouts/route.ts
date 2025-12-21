import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        const workouts = await prisma.workout.findMany({
            include: {
                exercises: true
            },
            orderBy: {
                date: 'desc'
            }
        })
        return NextResponse.json(workouts)
    } catch (error: any) {
        console.error('Workouts GET error:', error)
        return NextResponse.json({ error: error.message || 'Failed to fetch workouts' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const { title, date, duration, rating, exercises, userId } = await request.json()
        const user = await prisma.user.findFirst()
        if (!user) return NextResponse.json({ error: 'No user found' }, { status: 404 })

        const workout = await prisma.workout.create({
            data: {
                title,
                date,
                duration,
                rating,
                userId: userId || user.id,
                exercises: {
                    create: exercises.map((e: any) => ({
                        name: e.name,
                        sets: e.sets,
                        reps: e.reps,
                        weight: e.weight
                    }))
                }
            },
            include: {
                exercises: true
            }
        })
        return NextResponse.json(workout)
    } catch (error: any) {
        console.error('Workouts POST error:', error)
        return NextResponse.json({ error: error.message || 'Failed to create workout' }, { status: 500 })
    }
}
