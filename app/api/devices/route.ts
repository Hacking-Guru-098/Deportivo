import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        const devices = await prisma.device.findMany()
        return NextResponse.json(devices)
    } catch (error: any) {
        console.error('Devices GET error:', error)
        return NextResponse.json({ error: error.message || 'Failed to fetch devices' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const { name, type } = await request.json()
        const user = await prisma.user.findFirst()
        if (!user) return NextResponse.json({ error: 'No user found' }, { status: 404 })

        const existing = await prisma.device.findFirst({
            where: { name, userId: user.id }
        })

        if (existing) {
            // Toggle: Delete if exists
            await prisma.device.delete({ where: { id: existing.id } })
            return NextResponse.json({ success: true, connected: false })
        }

        const device = await prisma.device.create({
            data: { name, type, userId: user.id }
        })
        return NextResponse.json({ ...device, connected: true })
    } catch (error: any) {
        console.error('Devices POST error:', error)
        return NextResponse.json({ error: error.message || 'Failed to update device' }, { status: 500 })
    }
}
