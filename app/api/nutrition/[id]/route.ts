import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params
        await prisma.meal.delete({
            where: { id: parseInt(id) || id }
        })
        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Meal DELETE error:', error)
        return NextResponse.json({ error: 'Failed to delete meal' }, { status: 500 })
    }
}
