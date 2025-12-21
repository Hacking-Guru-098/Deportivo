import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        const posts = await prisma.post.findMany({
            include: {
                user: true,
                comments: {
                    include: {
                        user: true
                    }
                },
                tags: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        })
        return NextResponse.json(posts)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const { content, type, userId } = await request.json()
        // For now, we'll use a hardcoded user if userId is not provided
        const user = await prisma.user.findFirst()
        if (!user) return NextResponse.json({ error: 'No user found' }, { status: 404 })

        const post = await prisma.post.create({
            data: {
                content,
                type,
                userId: userId || user.id,
            },
            include: {
                user: true,
                comments: true,
                tags: true
            }
        })
        return NextResponse.json(post)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create post' }, { status: 500 })
    }
}
