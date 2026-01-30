'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { PageLayout } from '@/components/layout/page-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Download, Truck, Home, HelpCircle } from 'lucide-react'

function SuccessContent() {
  const searchParams = useSearchParams()
  const type = searchParams.get('type') || 'digital'
  const size = searchParams.get('size')
  const orderId = searchParams.get('orderId')

  const isDigital = type === 'digital'

  return (
    <PageLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <Card className="p-8 sm:p-12 text-center">
          {/* Success Icon */}
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="size-8 text-green-600" />
          </div>

          {/* Title */}
          <h1 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
            {isDigital ? 'Download Ready!' : 'Order Confirmed!'}
          </h1>

          {/* Order ID */}
          {orderId && (
            <p className="text-sm text-muted-foreground mb-4">
              Order ID: <span className="font-mono font-medium">{orderId}</span>
            </p>
          )}

          {/* Description */}
          <p className="text-muted-foreground mb-8">
            {isDigital
              ? 'Your digital masterpiece is ready to download. A copy has also been sent to your email.'
              : 'Thank you for your order! Your print is being prepared and will be shipped soon.'}
          </p>

          {/* Digital Download Button */}
          {isDigital && (
            <Button size="lg" className="gap-2 mb-8">
              <Download className="size-4" />
              Download Your Portrait
            </Button>
          )}

          {/* Order Details for Physical */}
          {!isDigital && (
            <div className="bg-muted/50 rounded-lg p-6 mb-8 text-left">
              <div className="flex items-start gap-4">
                <Truck className="size-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Your print order is being processed</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Production and shipping are handled by our print partner.
                  </p>
                  <div className="text-sm">
                    <p className="mb-1">
                      <span className="text-muted-foreground">Size:</span>{' '}
                      <span className="font-medium">{size || '12x18"'}</span>
                    </p>
                    <p className="mb-1">
                      <span className="text-muted-foreground">Type:</span>{' '}
                      <span className="font-medium capitalize">{type}</span>
                    </p>
                    <p>
                      <span className="text-muted-foreground">Estimated delivery:</span>{' '}
                      <span className="font-medium">7-12 business days</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="outline" disabled className="w-full opacity-60 bg-transparent">
                  Track Shipment (Coming Soon)
                </Button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/create">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Home className="size-4" />
                Create Another Portrait
              </Button>
            </Link>
            <Link href="/support">
              <Button variant="ghost" className="gap-2">
                <HelpCircle className="size-4" />
                Need Help?
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </PageLayout>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  )
}
