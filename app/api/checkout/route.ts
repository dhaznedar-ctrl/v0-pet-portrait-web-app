import { NextRequest, NextResponse } from 'next/server'

// Payment Provider Integration Guide:
// ===================================
// 1. STRIPE: Set CHECKOUT_PROVIDER=stripe and add STRIPE_SECRET_KEY
// 2. PAYPAL: Set CHECKOUT_PROVIDER=paypal and add PAYPAL_CLIENT_ID, PAYPAL_SECRET
// 3. IYZICO: Set CHECKOUT_PROVIDER=iyzico and add IYZICO_API_KEY, IYZICO_SECRET_KEY
//
// For production, uncomment and configure the appropriate payment provider below.

// import Stripe from 'stripe'
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

interface CheckoutRequestBody {
  email: string
  jobId?: string
  productType: 'digital' | 'print' | 'canvas'
  size?: string
  frameOption?: string
  amount: number
  currency?: string
  shippingAddress?: {
    firstName: string
    lastName: string
    address: string
    city: string
    state: string
    postalCode: string
    country: string
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequestBody = await request.json()
    const {
      email,
      jobId,
      productType,
      size,
      frameOption,
      amount,
      currency = 'USD',
      shippingAddress,
    } = body

    // Validate required fields
    if (!email || !productType || !amount) {
      return NextResponse.json(
        { error: 'Missing required fields: email, productType, and amount are required' },
        { status: 400 }
      )
    }

    // Validate email format
    if (!email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // For physical products, validate shipping address
    if (productType !== 'digital' && !shippingAddress) {
      return NextResponse.json(
        { error: 'Shipping address is required for physical products' },
        { status: 400 }
      )
    }

    const checkoutProvider = process.env.CHECKOUT_PROVIDER || 'mock'
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`

    // ============================
    // MOCK PROVIDER (Development)
    // ============================
    if (checkoutProvider === 'mock') {
      // In development, simulate successful payment
      console.log('[Checkout] Mock order created:', {
        orderId,
        email,
        productType,
        size,
        frameOption,
        amount,
        currency,
      })

      return NextResponse.json({
        success: true,
        provider: 'mock',
        orderId,
        redirectUrl: `/success?type=${productType}&size=${size || ''}&orderId=${orderId}`,
      })
    }

    // ============================
    // STRIPE INTEGRATION
    // ============================
    if (checkoutProvider === 'stripe') {
      // Uncomment when Stripe is configured:
      /*
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
      
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        customer_email: email,
        line_items: [
          {
            price_data: {
              currency: currency.toLowerCase(),
              product_data: {
                name: getProductName(productType, size),
                description: frameOption ? `Frame: ${frameOption}` : undefined,
              },
              unit_amount: Math.round(amount * 100), // Stripe uses cents
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}&type=${productType}`,
        cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/result?jobId=${jobId || ''}`,
        metadata: {
          orderId,
          jobId: jobId || '',
          productType,
          size: size || '',
          frameOption: frameOption || '',
        },
        shipping_address_collection: productType !== 'digital' ? {
          allowed_countries: ['US', 'CA', 'GB', 'DE', 'FR', 'AU', 'TR'],
        } : undefined,
      })

      return NextResponse.json({
        success: true,
        provider: 'stripe',
        sessionId: session.id,
        redirectUrl: session.url,
      })
      */
      
      return NextResponse.json(
        { error: 'Stripe not configured. Add STRIPE_SECRET_KEY to environment variables.' },
        { status: 500 }
      )
    }

    // ============================
    // IYZICO INTEGRATION (Turkey)
    // ============================
    if (checkoutProvider === 'iyzico') {
      // Uncomment when Iyzico is configured:
      /*
      const Iyzipay = require('iyzipay')
      const iyzipay = new Iyzipay({
        apiKey: process.env.IYZICO_API_KEY,
        secretKey: process.env.IYZICO_SECRET_KEY,
        uri: process.env.IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com'
      })

      // Create payment request...
      */
      
      return NextResponse.json(
        { error: 'Iyzico not configured. Add IYZICO_API_KEY and IYZICO_SECRET_KEY to environment variables.' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: `Unknown payment provider: ${checkoutProvider}. Set CHECKOUT_PROVIDER to 'mock', 'stripe', or 'iyzico'.` },
      { status: 500 }
    )

  } catch (error) {
    console.error('[Checkout] Error:', error)
    return NextResponse.json(
      { error: 'Checkout failed. Please try again.' },
      { status: 500 }
    )
  }
}

function getProductName(type: string, size?: string): string {
  switch (type) {
    case 'digital':
      return 'Instant Digital Masterpiece'
    case 'print':
      return `Poster Print${size ? ` (${size})` : ''}`
    case 'canvas':
      return `Canvas${size ? ` (${size})` : ''}`
    default:
      return 'Pet Portrait'
  }
}
