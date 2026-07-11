import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'production' ? ['error'] : ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

/**
 * Ensure the Application table exists before we query it.
 *
 * On local dev this is handled by `prisma db push`, but on serverless hosts
 * (Vercel, Netlify, etc.) the filesystem is ephemeral and we cannot run
 * `db push` at runtime. Running `CREATE TABLE IF NOT EXISTS` is idempotent
 * and cheap, so the form works everywhere out of the box.
 */
let schemaReady: Promise<void> | null = null

export async function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      try {
        await db.$executeRawUnsafe(`
          CREATE TABLE IF NOT EXISTS "Application" (
            "id" TEXT NOT NULL PRIMARY KEY,
            "firstName" TEXT NOT NULL,
            "lastName" TEXT NOT NULL,
            "email" TEXT NOT NULL,
            "phone" TEXT,
            "country" TEXT NOT NULL,
            "city" TEXT,
            "creatorHandle" TEXT NOT NULL,
            "contentNiche" TEXT NOT NULL,
            "platforms" TEXT NOT NULL,
            "followerRange" TEXT NOT NULL,
            "viewRange" TEXT,
            "primaryLink" TEXT NOT NULL,
            "otherLinks" TEXT,
            "participation" TEXT,
            "aboutYourself" TEXT NOT NULL,
            "eventExperience" TEXT,
            "referralSource" TEXT,
            "agreeTerms" BOOLEAN NOT NULL DEFAULT 0,
            "consentMedia" BOOLEAN NOT NULL DEFAULT 0,
            "optInUpdates" BOOLEAN NOT NULL DEFAULT 0,
            "status" TEXT NOT NULL DEFAULT 'pending',
            "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            "updatedAt" DATETIME NOT NULL
          )
        `)
        await db.$executeRawUnsafe(`
          CREATE INDEX IF NOT EXISTS "Application_email_idx" ON "Application"("email")
        `)
        await db.$executeRawUnsafe(`
          CREATE INDEX IF NOT EXISTS "Application_createdAt_idx" ON "Application"("createdAt")
        `)
      } catch (err) {
        // Ignore "already exists" errors — table may already be present
        schemaReady = null
        throw err
      }
    })()
  }
  return schemaReady
}
