import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSignedFileUrl } from '@/lib/storage'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const job = await prisma.job.findUnique({
      where: { id },
      include: {
        upload: true,
      },
    })

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    // If job is completed and has output, get signed URL
    let outputUrl: string | null = null
    if (job.status === 'completed' && job.outputKey) {
      try {
        outputUrl = await getSignedFileUrl(job.outputKey)
      } catch (e) {
        // Output might not exist yet in mock mode
        outputUrl = '/placeholder.svg?height=600&width=480'
      }
    }

    return NextResponse.json({
      id: job.id,
      status: job.status,
      progress: job.progress,
      message: job.message,
      error: job.error,
      outputUrl,
      createdAt: job.createdAt.toISOString(),
      updatedAt: job.updatedAt.toISOString(),
    })
  } catch (error) {
    console.error('Job status error:', error)
    return NextResponse.json(
      { error: 'Failed to get job status' },
      { status: 500 }
    )
  }
}
