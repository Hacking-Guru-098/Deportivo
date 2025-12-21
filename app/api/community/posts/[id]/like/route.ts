import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const postId = params.id

        const post = await prisma.post.update({
            where: { id: postId },
            data: {
                likes: { increment: 1 }
            }
        })

        return NextResponse.json(post)
    } catch (error: any) {
        console.error('Post LIKE error:', error)
        return NextResponse.json({ error: error.message || 'Failed to like post' }, { status: 500 })
    }
}
