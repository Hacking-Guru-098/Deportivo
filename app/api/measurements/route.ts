import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        const measurements = await prisma.measurement.findMany({
            orderBy: { date: 'desc' }
        })
        return NextResponse.json(measurements)
    } catch (error: any) {
        console.error('Measurements GET error:', error)
        return NextResponse.json({ error: error.message || 'Failed to fetch measurements' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const { date, weight, bodyFat, muscleMass } = await request.json()
        const user = await prisma.user.findFirst()
        if (!user) return NextResponse.json({ error: 'No user found' }, { status: 404 })

        const measurement = await prisma.measurement.create({
            data: {
                date: date || new Date().toISOString().split('T')[0],
                weight: parseFloat(weight),
                bodyFat: parseFloat(bodyFat),
                muscleMass: parseFloat(muscleMass),
                userId: user.id
            }
        })
        return NextResponse.json(measurement)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save measurement' }, { status: 500 })
    }
}
