import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const postId = params.id
        const { content, userId } = await request.json()

        const user = await prisma.user.findFirst()
        if (!user) return NextResponse.json({ error: 'No user found' }, { status: 404 })

        const comment = await prisma.comment.create({
            data: {
                content,
                postId,
                userId: userId || user.id
            },
            include: {
                user: true
            }
        })

        return NextResponse.json(comment)
    } catch (error: any) {
        console.error('Post COMMENT error:', error)
        return NextResponse.json({ error: error.message || 'Failed to add comment' }, { status: 500 })
    }
}
