import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        const events = await prisma.event.findMany({
            orderBy: { date: 'asc' }
        })
        return NextResponse.json(events)
    } catch (error: any) {
        console.error('Events GET error:', error)
        return NextResponse.json({ error: error.message || 'Failed to fetch events' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const { title, date, time } = await request.json()
        const user = await prisma.user.findFirst()
        if (!user) return NextResponse.json({ error: 'No user found' }, { status: 404 })

        const event = await prisma.event.create({
            data: {
                title,
                date,
                time,
                userId: user.id
            }
        })
        return NextResponse.json(event)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create event' }, { status: 500 })
    }
}
