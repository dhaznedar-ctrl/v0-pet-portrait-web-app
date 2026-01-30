import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { uploadFile } from '@/lib/storage'
import { checkRateLimit, hashIP } from '@/lib/rate-limit'
import { MAX_FILE_SIZE, ACCEPTED_FILE_TYPES } from '@/lib/constants'

export async function POST(request: NextRequest) {
  try {
    // Get IP for rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') || 
               '127.0.0.1'
    const ipHash = hashIP(ip)

    // Check rate limit
    const rateLimitResult = await checkRateLimit(ipHash)
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded',
          message: `You've reached the daily limit. Try again after ${rateLimitResult.resetAt.toLocaleString()}`,
          resetAt: rateLimitResult.resetAt.toISOString(),
        },
        { status: 429 }
      )
    }

    // Parse form data
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const email = formData.get('email') as string | null

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file type
    if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPG and PNG are allowed.' },
        { status: 400 }
      )
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10MB.' },
        { status: 400 }
      )
    }

    // Get or create user
    let user = email
      ? await prisma.user.findUnique({ where: { email } })
      : null

    if (!user && email) {
      user = await prisma.user.create({
        data: { email },
      })
    }

    // If no email provided, create a temporary user
    if (!user) {
      user = await prisma.user.create({
        data: { email: `temp-${Date.now()}@petcanvas.local` },
      })
    }

    // Upload file to storage
    const buffer = Buffer.from(await file.arrayBuffer())
    const uploadResult = await uploadFile(buffer, file.name, file.type)

    // Calculate expiration (24 hours from now)
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 24)

    // Create upload record
    const upload = await prisma.upload.create({
      data: {
        userId: user.id,
        fileKey: uploadResult.fileKey,
        fileName: file.name,
        mimeType: file.type,
        size: file.size,
        expiresAt,
      },
    })

    return NextResponse.json({
      success: true,
      uploadId: upload.id,
      fileKey: upload.fileKey,
      url: uploadResult.url,
      expiresAt: upload.expiresAt.toISOString(),
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Upload failed', message: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
