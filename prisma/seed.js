const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
    // Create a default user
    const user = await prisma.user.upsert({
        where: { email: 'demo@example.com' },
        update: {},
        create: {
            email: 'demo@example.com',
            name: 'Sarah Johnson',
        },
    })

    // Add initial workouts
    await prisma.workout.create({
        data: {
            userId: user.id,
            title: 'Initial Full Body',
            date: new Date().toISOString().split('T')[0],
            duration: 45,
            rating: 5,
            exercises: {
                create: [
                    { name: 'Squat', sets: 3, reps: 10, weight: 100 },
                    { name: 'Bench Press', sets: 3, reps: 8, weight: 135 },
                ]
            }
        }
    })

    // Add initial meals
    await prisma.meal.createMany({
        data: [
            { userId: user.id, name: 'Breakfast', calories: 400, protein: 20, carbs: 50, fat: 15, date: new Date().toISOString().split('T')[0] },
            { userId: user.id, name: 'Lunch', calories: 600, protein: 30, carbs: 70, fat: 20, date: new Date().toISOString().split('T')[0] },
        ]
    })

    // Add initial posts
    await prisma.post.create({
        data: {
            userId: user.id,
            content: 'Just completed my first marathon! 🏃‍♀️🎉',
            type: 'achievement',
            likes: 24,
        }
    })

    console.log('Seeding finished.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
