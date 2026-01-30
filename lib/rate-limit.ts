import { createHash } from 'crypto'
import { prisma } from './db'

const ANONYMOUS_LIMIT = 5 // tries per day
const PAID_LIMIT = 20 // tries per day

export function hashIP(ip: string): string {
  const salt = process.env.IP_HASH_SALT || 'pet-canvas-default-salt'
  return createHash('sha256').update(`${ip}${salt}`).digest('hex')
}

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetAt: Date
}

export async function checkRateLimit(
  ipHash: string,
  isPaid = false
): Promise<RateLimitResult> {
  const limit = isPaid ? PAID_LIMIT : ANONYMOUS_LIMIT
  const now = new Date()
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(0, 0, 0, 0)

  try {
    // Find or create rate limit record
    let rateLimit = await prisma.rateLimit.findUnique({
      where: { ipHash },
    })

    if (!rateLimit) {
      // Create new record
      rateLimit = await prisma.rateLimit.create({
        data: {
          ipHash,
          count: 0,
          resetAt: tomorrow,
        },
      })
    }

    // Check if reset time has passed
    if (rateLimit.resetAt <= now) {
      // Reset the counter
      rateLimit = await prisma.rateLimit.update({
        where: { ipHash },
        data: {
          count: 0,
          resetAt: tomorrow,
        },
      })
    }

    // Check if limit exceeded
    if (rateLimit.count >= limit) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: rateLimit.resetAt,
      }
    }

    // Increment counter
    await prisma.rateLimit.update({
      where: { ipHash },
      data: {
        count: rateLimit.count + 1,
      },
    })

    return {
      allowed: true,
      remaining: limit - rateLimit.count - 1,
      resetAt: rateLimit.resetAt,
    }
  } catch (error) {
    console.error('Rate limit check error:', error)
    // In case of database error, allow the request but log it
    return {
      allowed: true,
      remaining: limit,
      resetAt: tomorrow,
    }
  }
}
