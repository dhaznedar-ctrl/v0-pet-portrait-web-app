'use client'

import { Suspense, useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { PageLayout } from '@/components/layout/page-layout'
import { ProtectedImage } from '@/components/create/protected-image'
import { PricingCards } from '@/components/create/pricing-cards'
import { Stepper } from '@/components/create/stepper'
import { SaveForLaterModal } from '@/components/modals/save-for-later-modal'
import { Button } from '@/components/ui/button'
import { PRODUCTS } from '@/lib/constants'
import type { PricingOption, FrameOption } from '@/lib/types'
import { Mail, Home } from 'lucide-react'
import { toast } from 'sonner'

const STEPS = [
  { id: 'theme', label: 'Choose Theme' },
  { id: 'upload', label: 'See Masterpiece' },
  { id: 'order', label: 'Download or Order' },
]

function ResultContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const jobId = searchParams.get('jobId')
  const productId = searchParams.get('productId')
  
  const [saveModalOpen, setSaveModalOpen] = useState(false)

  // Get the selected product name for display
  const selectedProduct = PRODUCTS.find((p) => p.id === productId)

  // Mock generated image URL - in real app this would come from the API
  const generatedImageUrl = '/placeholder.svg?height=600&width=480'

  // Show "Masterpiece created!" toast on page load
  useEffect(() => {
    const hasShownToast = sessionStorage.getItem(`toast-shown-${jobId}`)
    if (!hasShownToast && jobId) {
      toast.success('Masterpiece created!', {
        description: 'Your pet portrait is ready',
        duration: 4000,
      })
      sessionStorage.setItem(`toast-shown-${jobId}`, 'true')
    }
  }, [jobId])

  const handlePricingSelect = (
    pricing: PricingOption,
    frame: FrameOption,
    size: string
  ) => {
    // Calculate final price with frame multiplier
    const basePrice = pricing.price
    const multiplier = frame.priceMultiplier || 1
    const finalPrice = Math.round(basePrice * multiplier)
    
    // Redirect to checkout page with all order details
    const checkoutUrl = `/checkout?type=${pricing.category}&size=${size}&frame=${frame.id}&price=${finalPrice}&jobId=${jobId || ''}`
    router.push(checkoutUrl)
  }

  const handleSaveForLater = () => {
    setSaveModalOpen(true)
  }

  const handleCreateAnother = () => {
    router.push('/create')
  }

  const handleStepClick = (stepIndex: number) => {
    if (stepIndex === 0) {
      router.push('/create')
    } else if (stepIndex === 1) {
      router.push(`/create?productId=${productId}`)
    }
  }

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Stepper - Step 3 */}
        <Stepper steps={STEPS} currentStep={2} onStepClick={handleStepClick} />

        {/* Title */}
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="font-serif text-lg sm:text-2xl font-bold">
            Your Pet Portrait
          </h1>
          {selectedProduct && (
            <p className="text-xs sm:text-sm text-muted-foreground">
              {selectedProduct.name} Style
            </p>
          )}
        </div>

        {/* Generated Image Preview with Watermark */}
        <div className="max-w-xs sm:max-w-sm mx-auto mb-6 sm:mb-8">
          <div className="aspect-[4/5] rounded-lg overflow-hidden bg-gradient-to-br from-pink-100 to-pink-200 relative shadow-lg">
            <ProtectedImage
              src={generatedImageUrl}
              alt="Your generated pet portrait"
              className="w-full h-full"
              showWatermark
            />
          </div>
        </div>

        {/* Pricing Section */}
        <div className="mb-6 sm:mb-8">
          <h2 className="font-serif text-base sm:text-xl font-bold text-center mb-3 sm:mb-4">
            Choose Your Format
          </h2>
          <PricingCards onSelect={handlePricingSelect} />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 pt-4 sm:pt-6 border-t">
          <Button variant="outline" onClick={handleSaveForLater} className="gap-1.5 text-xs sm:text-sm h-8 sm:h-9 bg-transparent">
            <Mail className="size-3.5 sm:size-4" />
            Save for Later
          </Button>
          <Button variant="ghost" onClick={handleCreateAnother} className="gap-1.5 text-xs sm:text-sm h-8 sm:h-9">
            <Home className="size-3.5 sm:size-4" />
            Create Another
          </Button>
        </div>
      </div>

      {/* Save for Later Modal */}
      <SaveForLaterModal 
        open={saveModalOpen} 
        onOpenChange={setSaveModalOpen}
        jobId={jobId || ''}
      />
    </PageLayout>
  )
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ResultContent />
    </Suspense>
  )
}
