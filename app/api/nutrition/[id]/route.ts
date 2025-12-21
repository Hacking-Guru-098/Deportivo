import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params
        await prisma.meal.delete({
            where: { id }
        })
        return NextResponse.json({ success: true })
    } catch (error: any) {
        console.error('Meal DELETE error:', error)
        return NextResponse.json({ error: error.message || 'Failed to delete meal' }, { status: 500 })
    }
}
