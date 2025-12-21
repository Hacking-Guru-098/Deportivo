import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
    try {
        const { content } = await request.json()

        // Simple logic for "AI" responses based on keywords
        let response = "I'm not sure how to help with that. Could you tell me more about your goals?"

        const input = content.toLowerCase()
        if (input.includes('hello') || input.includes('hi')) {
            response = "Hello! I'm your Sporty AI Coach. How can I help you crush your fitness goals today?"
        } else if (input.includes('workout') || input.includes('exercise')) {
            response = "Consistency is key! For strength, try aiming for 3-4 full-body sessions a week with progressive overload."
        } else if (input.includes('diet') || input.includes('protein') || input.includes('eat')) {
            response = "Nutrition is 70% of the battle. Make sure you're getting at least 1.6g of protein per kg of body weight for muscle recovery."
        } else if (input.includes('tired') || input.includes('rest')) {
            response = "Listen to your body. Recovery is when the growth happens. Ensure you get 7-9 hours of quality sleep!"
        } else if (input.includes('motivation')) {
            response = "Discipline over motivation. Even a 10-minute walk is better than doing nothing. You got this!"
        }

        return NextResponse.json({ sender: 'coach', content: response })
    } catch (error: any) {
        console.error('Coach POST error:', error)
        return NextResponse.json({ error: error.message || 'Failed to process AI message' }, { status: 500 })
    }
}
