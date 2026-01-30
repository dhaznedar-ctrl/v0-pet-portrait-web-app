import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hashIP } from '@/lib/rate-limit'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      email,
      acceptedA,
      acceptedB,
      acceptedC = false,
      consentVersion,
    } = body

    if (!email || acceptedA === undefined || acceptedB === undefined || !consentVersion) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get IP and user agent
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') || 
               '127.0.0.1'
    const ipHash = hashIP(ip)
    const userAgent = request.headers.get('user-agent') || 'Unknown'

    // Get or create user
    let user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      user = await prisma.user.create({ data: { email } })
    }

    // Create consent record
    const consent = await prisma.consent.create({
      data: {
        userId: user.id,
        ipHash,
        userAgent,
        consentVersion,
        acceptedA,
        acceptedB,
        acceptedC,
      },
    })

    return NextResponse.json({
      success: true,
      consentId: consent.id,
    })
  } catch (error) {
    console.error('Consent error:', error)
    return NextResponse.json(
      { error: 'Failed to save consent' },
      { status: 500 }
    )
  }
}
