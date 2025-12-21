import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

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
    } catch (error) {
        return NextResponse.json({ error: 'Failed to rate workout' }, { status: 500 })
    }
}
