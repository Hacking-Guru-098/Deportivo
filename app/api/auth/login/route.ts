import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json()

        // Simple mock auth for demo purposes
        // Find or create user
        let user = await prisma.user.findUnique({
            where: { email }
        })

        if (!user) {
            user = await prisma.user.create({
                data: {
                    email,
                    name: email.split('@')[0]
                }
            })
        }

        // In a real app, we'd verify password hash here
        return NextResponse.json({ success: true, user })
    } catch (error) {
        return NextResponse.json({ error: 'Authentication failed' }, { status: 500 })
    }
}
