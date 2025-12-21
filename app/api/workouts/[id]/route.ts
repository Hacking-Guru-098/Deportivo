import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params
        await prisma.workout.delete({
            where: { id }
        })
        return NextResponse.json({ success: true })
    } catch (error: any) {
        console.error('Workout DELETE error:', error)
        return NextResponse.json({ error: error.message || 'Failed to delete workout' }, { status: 500 })
    }
}
