import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        // Rank users by workout count or post count
        const users = await prisma.user.findMany({
            include: {
                _count: {
                    select: { workouts: true, posts: true }
                }
            }
        })

        const leaderboard = users.map(user => ({
            id: user.id,
            name: user.name,
            score: (user._count.workouts * 10) + (user._count.posts * 5),
            workouts: user._count.workouts,
            posts: user._count.posts
        })).sort((a, b) => b.score - a.score)

        return NextResponse.json(leaderboard)
    } catch (error: any) {
        console.error('Leaderboard GET error:', error)
        return NextResponse.json({ error: error.message || 'Failed to fetch leaderboard' }, { status: 500 })
    }
}
