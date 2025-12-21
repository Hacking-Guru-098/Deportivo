import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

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
    } catch (error) {
        return NextResponse.json({ error: 'Failed to like post' }, { status: 500 })
    }
}
