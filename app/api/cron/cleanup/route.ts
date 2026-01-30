import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { deleteFile } from '@/lib/storage'

// This endpoint should be called by a cron job (e.g., Vercel Cron, external cron service)
// Recommended: Run daily to clean up expired uploads and rate limit records

export async function GET(request: NextRequest) {
  try {
    // Verify cron secret (optional security measure)
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const now = new Date()
    let deletedUploads = 0
    let deletedRateLimits = 0
    const errors: string[] = []

    // 1. Clean up expired uploads
    const expiredUploads = await prisma.upload.findMany({
      where: {
        expiresAt: { lt: now },
      },
    })

    for (const upload of expiredUploads) {
      try {
        // Delete file from storage
        await deleteFile(upload.fileKey)
        
        // Delete database record
        await prisma.upload.delete({
          where: { id: upload.id },
        })
        
        deletedUploads++
      } catch (error) {
        const errorMsg = `Failed to delete upload ${upload.id}: ${error}`
        console.error(errorMsg)
        errors.push(errorMsg)
      }
    }

    // 2. Clean up old rate limit records (older than 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const deleteResult = await prisma.rateLimit.deleteMany({
      where: {
        resetAt: { lt: sevenDaysAgo },
      },
    })
    deletedRateLimits = deleteResult.count

    // 3. Clean up failed jobs older than 30 days
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const deletedJobs = await prisma.job.deleteMany({
      where: {
        status: 'failed',
        createdAt: { lt: thirtyDaysAgo },
      },
    })

    return NextResponse.json({
      success: true,
      timestamp: now.toISOString(),
      cleaned: {
        uploads: deletedUploads,
        rateLimits: deletedRateLimits,
        failedJobs: deletedJobs.count,
      },
      errors: errors.length > 0 ? errors : undefined,
    })
  } catch (error) {
    console.error('Cleanup error:', error)
    return NextResponse.json(
      { error: 'Cleanup failed', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
