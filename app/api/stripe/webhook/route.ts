import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// TODO: Implement actual Stripe webhook handling
// import Stripe from 'stripe'
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      )
    }

    // TODO: Verify webhook signature
    // const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!
    // const event = stripe.webhooks.constructEvent(body, signature, webhookSecret)

    // For now, parse the body as JSON (mock implementation)
    const event = JSON.parse(body)

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object
        
        // Find and update order
        const order = await prisma.order.findFirst({
          where: { stripeSessionId: session.id },
        })

        if (order) {
          await prisma.order.update({
            where: { id: order.id },
            data: { paid: true },
          })
        }
        break
      }

      case 'payment_intent.payment_failed': {
        // Handle failed payment
        const paymentIntent = event.data.object
        console.error('Payment failed:', paymentIntent.id)
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}
