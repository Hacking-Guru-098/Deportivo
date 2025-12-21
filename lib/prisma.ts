import { PrismaClient } from '@prisma/client'
import path from 'path'

const prismaClientSingleton = () => {
  // Use absolute path for SQLite to work correctly on Vercel
  const dbPath = path.join(process.cwd(), 'prisma', 'dev.db')
  const url = process.env.DATABASE_URL || `file:${dbPath}`

  return new PrismaClient({
    datasources: {
      db: {
        url: url
      }
    }
  })
}

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prisma ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma
