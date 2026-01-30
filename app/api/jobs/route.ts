import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hashIP } from '@/lib/rate-limit'
import { ART_STYLES } from '@/lib/constants'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { uploadId, productId, styleId, email } = body

    if (!uploadId || !productId || !styleId) {
      return NextResponse.json(
        { error: 'Missing required fields: uploadId, productId, styleId' },
        { status: 400 }
      )
    }

    // Verify upload exists
    const upload = await prisma.upload.findUnique({
      where: { id: uploadId },
      include: { user: true },
    })

    if (!upload) {
      return NextResponse.json(
        { error: 'Upload not found' },
        { status: 404 }
      )
    }

    // Check if upload has expired
    if (upload.expiresAt < new Date()) {
      return NextResponse.json(
        { error: 'Upload has expired. Please upload a new photo.' },
        { status: 410 }
      )
    }

    // Get user (update email if provided)
    let userId = upload.userId
    if (email && email !== upload.user.email) {
      // Check if user with this email exists
      const existingUser = await prisma.user.findUnique({ where: { email } })
      if (existingUser) {
        userId = existingUser.id
      } else {
        // Update current user's email
        await prisma.user.update({
          where: { id: upload.userId },
          data: { email },
        })
      }
    }

    // Get style configuration
    const style = ART_STYLES.find((s) => s.id === styleId)
    if (!style) {
      return NextResponse.json(
        { error: 'Invalid style selected' },
        { status: 400 }
      )
    }

    // Create job
    const job = await prisma.job.create({
      data: {
        userId,
        uploadId,
        productId,
        styleId,
        status: 'queued',
        progress: 0,
        message: 'Job queued for processing',
      },
    })

    // In dev mode, we could process inline
    // In production, this would be picked up by a worker
    // For now, we'll simulate async processing with a timeout
    if (process.env.NODE_ENV === 'development' || process.env.PROCESS_INLINE === 'true') {
      // Don't await - let it process in background
      processJobInline(job.id).catch(console.error)
    }

    return NextResponse.json({
      success: true,
      jobId: job.id,
      status: job.status,
    })
  } catch (error) {
    console.error('Job creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    )
  }
}

// Inline job processing for development
async function processJobInline(jobId: string) {
  try {
    // Update status to processing
    await prisma.job.update({
      where: { id: jobId },
      data: {
        status: 'processing',
        progress: 10,
        message: 'Analyzing your photo...',
      },
    })

    // Simulate processing stages
    const stages = [
      { progress: 20, message: 'Detecting unique features...' },
      { progress: 35, message: 'Applying the Pet Canvas Art style...' },
      { progress: 50, message: 'Painting initial layers...' },
      { progress: 65, message: 'Building depth and texture...' },
      { progress: 80, message: 'Refining brushwork...' },
      { progress: 95, message: 'Adding final touches...' },
    ]

    for (const stage of stages) {
      await new Promise((resolve) => setTimeout(resolve, 5000)) // 5 seconds per stage
      await prisma.job.update({
        where: { id: jobId },
        data: {
          progress: stage.progress,
          message: stage.message,
        },
      })
    }

    // TODO: Actually call AI provider here
    // const provider = getAIProvider()
    // const result = await provider.generateImage({ ... })

    // For now, simulate completion
    await new Promise((resolve) => setTimeout(resolve, 5000))
    
    await prisma.job.update({
      where: { id: jobId },
      data: {
        status: 'completed',
        progress: 100,
        message: 'Your portrait is ready!',
        outputKey: `generated-${jobId}.png`, // Mock output key
      },
    })
  } catch (error) {
    console.error('Job processing error:', error)
    await prisma.job.update({
      where: { id: jobId },
      data: {
        status: 'failed',
        error: error instanceof Error ? error.message : 'Processing failed',
      },
    })
  }
}
