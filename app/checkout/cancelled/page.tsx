'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { PageLayout } from '@/components/layout/page-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { XCircle, ArrowLeft, RotateCcw } from 'lucide-react'

function CancelledContent() {
  const searchParams = useSearchParams()
  const jobId = searchParams.get('jobId')

  return (
    <PageLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center">
          {/* X Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <XCircle className="size-10 text-muted-foreground" />
            </div>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
            Payment Cancelled
          </h1>

          {/* Description */}
          <p className="text-muted-foreground text-lg mb-8">
            No charges were made. You can return to complete your purchase anytime.
          </p>

          {/* Need Help Card */}
          <Card className="mb-8">
            <CardContent className="p-6 sm:p-8">
              <h2 className="font-serif text-xl font-bold mb-3">
                Need Help?
              </h2>
              <p className="text-muted-foreground">
                If you experienced any issues during checkout, please contact our support team.
                <br />
                We&apos;re here to help make your Pet Canvas experience seamless.
              </p>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {jobId ? (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gap-2 bg-transparent"
              >
                <Link href={`/result?jobId=${jobId}`}>
                  <ArrowLeft className="size-4" />
                  Return to Portrait
                </Link>
              </Button>
            ) : (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gap-2 bg-transparent"
              >
                <Link href="/create">
                  <ArrowLeft className="size-4" />
                  Return to Create
                </Link>
              </Button>
            )}
            <Button
              asChild
              size="lg"
              className="gap-2 bg-foreground text-background hover:bg-foreground/90"
            >
              <Link href="/create">
                <RotateCcw className="size-4" />
                Start Over
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

export default function PaymentCancelledPage() {
  return (
    <Suspense fallback={null}>
      <CancelledContent />
    </Suspense>
  )
}
