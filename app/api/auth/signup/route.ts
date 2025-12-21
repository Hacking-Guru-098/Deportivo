import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
    try {
        const { name, email, password } = await request.json()

        // Check if user exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 })
        }

        const user = await prisma.user.create({
            data: {
                name,
                email,
                // In a real app, hash the password!
            }
        })

        return NextResponse.json({ success: true, user })
    } catch (error) {
        console.error('Signup error:', error)
        return NextResponse.json({ error: 'Failed to create account' }, { status: 500 })
    }
}
