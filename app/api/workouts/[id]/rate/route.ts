import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { rating } = await request.json()
        const workout = await prisma.workout.update({
            where: { id: params.id },
            data: { rating: parseInt(rating) }
        })
        return NextResponse.json(workout)
    } catch (error: any) {
        console.error('Workout RATE error:', error)
        return NextResponse.json({ error: error.message || 'Failed to rate workout' }, { status: 500 })
    }
}
