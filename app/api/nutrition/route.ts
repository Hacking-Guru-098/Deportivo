import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'
export async function GET() {
    try {
        const meals = await prisma.meal.findMany({
            orderBy: {
                date: 'desc'
            }
        })
        return NextResponse.json(meals)
    } catch (error: any) {
        console.error('Nutrition GET error:', error)
        return NextResponse.json({ error: error.message || 'Failed to fetch meals' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const { name, calories, protein, carbs, fat, date, userId } = await request.json()
        const user = await prisma.user.findFirst()
        if (!user) return NextResponse.json({ error: 'No user found' }, { status: 404 })

        const meal = await prisma.meal.create({
            data: {
                name,
                calories,
                protein,
                carbs,
                fat,
                date: date || new Date().toISOString().split('T')[0],
                userId: userId || user.id,
            }
        })
        return NextResponse.json(meal)
    } catch (error: any) {
        console.error('Nutrition POST error:', error)
        return NextResponse.json({ error: error.message || 'Failed to create meal' }, { status: 500 })
    }
}
