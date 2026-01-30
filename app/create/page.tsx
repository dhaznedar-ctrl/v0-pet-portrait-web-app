'use client'

import { cn } from "@/lib/utils"

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { PageLayout } from '@/components/layout/page-layout'
import { Stepper } from '@/components/create/stepper'
import { ProductGrid } from '@/components/create/product-grid'
import { UploadSection } from '@/components/create/upload-section'
import { ConsentSection } from '@/components/create/consent-section'
import { GenerationLoading } from '@/components/create/generation-loading'
import { Button } from '@/components/ui/button'
import { CONSENT_VERSION, PRODUCTS, PRODUCT_CATEGORIES, type ProductCategory } from '@/lib/constants'
import type { CreateFlowState, ConsentPayload } from '@/lib/types'
import { toast } from 'sonner'
import { ArrowLeft, Check } from 'lucide-react'
import Image from 'next/image'

const STEPS = [
  { id: 'theme', label: 'Choose Theme' },
  { id: 'upload', label: 'See Masterpiece' },
  { id: 'preview', label: 'Download or Order' },
]

export default function CreatePage() {
  const router = useRouter()
  const [state, setState] = useState<CreateFlowState>({
    step: 0,
    productId: null,
    uploadedFile: null,
    uploadedPreviewUrl: null,
    uploadId: null,
    styleId: null,
    consents: null,
    email: '',
    jobId: null,
    orderId: null,
    generatedImageUrl: null,
    selectedPricing: null,
    selectedFrame: null,
  })

  const [acceptedA, setAcceptedA] = useState(false)
  const [acceptedB, setAcceptedB] = useState(false)
  const [acceptedC, setAcceptedC] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('pets')
  
  // Get selected product for dynamic text
  const selectedProduct = state.productId ? PRODUCTS.find(p => p.id === state.productId) : null
  const isKidsCategory = selectedProduct?.category === 'kids'
  const isFamilyCategory = selectedProduct?.category === 'family'
  const requiresGuardianConsent = isKidsCategory || isFamilyCategory

  // Check if consents are accepted (enables upload)
  // For kids and family categories, also require guardian consent (in case children are in photos)
  const consentsAccepted = acceptedA && acceptedB && (requiresGuardianConsent ? acceptedC : true)

  const canProceed = useCallback(() => {
    switch (state.step) {
      case 0:
        return !!state.productId
      case 1:
        return false // Manual proceed disabled - auto-proceeds after upload
      default:
        return false
    }
  }, [state.step, state.productId])

  const handleNext = useCallback(() => {
    if (state.step === 0 && state.productId) {
      setState((prev) => ({ ...prev, step: 1 }))
    }
  }, [state.step, state.productId])

  const handleBack = useCallback(() => {
    if (state.step > 0 && !isGenerating) {
      setState((prev) => ({ ...prev, step: prev.step - 1 }))
    }
  }, [state.step, isGenerating])

  const handleStepClick = useCallback((stepIndex: number) => {
    if (stepIndex < state.step && !isGenerating) {
      setState((prev) => ({ ...prev, step: stepIndex }))
    }
  }, [state.step, isGenerating])

  const handleProductSelect = useCallback((productId: string) => {
    // Reset consents when selecting a new product
    setAcceptedA(false)
    setAcceptedB(false)
    setAcceptedC(false)
    setState((prev) => ({ ...prev, productId, step: 1 }))
  }, [])

  // When file is uploaded, save consents and start generation automatically
  const handleFileSelect = useCallback((file: File) => {
    const previewUrl = URL.createObjectURL(file)
    
    // Save consent payload
    const consentPayload: ConsentPayload = {
      acceptedA,
      acceptedB,
      acceptedC: false,
      consentVersion: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    }
    
    setState((prev) => ({
      ...prev,
      uploadedFile: file,
      uploadedPreviewUrl: previewUrl,
      consents: consentPayload,
    }))
    
    toast.success('Photo uploaded! Starting generation...')
    
    // Start generation automatically
    setIsGenerating(true)
  }, [acceptedA, acceptedB])

  const handleGenerationComplete = useCallback(() => {
    // In production, this would be triggered by the job status API
    // For now, simulate completion and redirect to result page
    const mockJobId = `job_${Date.now()}`
    setState((prev) => ({ ...prev, jobId: mockJobId }))
    router.push(`/result?jobId=${mockJobId}&productId=${state.productId}`)
  }, [router, state.productId])

  // Cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (state.uploadedPreviewUrl) {
        URL.revokeObjectURL(state.uploadedPreviewUrl)
      }
    }
  }, [state.uploadedPreviewUrl])

  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Stepper - hide during generation */}
        {!isGenerating && <Stepper steps={STEPS} currentStep={state.step} onStepClick={handleStepClick} />}

        {/* Generation Loading Screen */}
        {isGenerating && (
          <GenerationLoading onComplete={handleGenerationComplete} />
        )}

        {/* Step 0: Theme/Product Selection */}
        {!isGenerating && state.step === 0 && (
          <div>
            {/* Category Filter Tabs */}
            <div className="flex justify-center mb-3 sm:mb-5">
              <div className="inline-flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 bg-muted/50 rounded-full">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      'flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-full transition-all',
                      selectedCategory === cat.id
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {cat.icon === 'paw' && (
                      <svg className="size-3.5 sm:size-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-2c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm4-4c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm-8 0c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z"/>
                      </svg>
                    )}
                    {cat.label}
                    {cat.isNew && (
                      <span className="ml-0.5 sm:ml-1 px-1 sm:px-1.5 py-0.5 text-[8px] sm:text-[10px] font-bold bg-orange-400 text-white rounded">
                        New
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-center mb-3 sm:mb-5">
              <h1 className="font-serif text-lg sm:text-2xl md:text-3xl font-bold mb-0.5">
                Choose Your Art Style
              </h1>
              <p className="text-[10px] sm:text-sm text-muted-foreground whitespace-nowrap">
                Free Preview · From $29 · Select your style
              </p>
            </div>
            <ProductGrid
              selectedProductId={state.productId}
              onSelect={handleProductSelect}
              categoryFilter={selectedCategory}
            />
          </div>
        )}

        {/* Step 1: Consent + Upload Photo */}
        {!isGenerating && state.step === 1 && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-3 sm:mb-5">
              <h1 className="font-serif text-base sm:text-xl md:text-2xl font-bold mb-0.5 whitespace-nowrap">
                {selectedProduct?.customText?.uploadHeadline || "Ready For Your Pet's Masterpiece?"}
              </h1>
              {selectedProduct?.customText?.uploadSubheadline && (
                <p className="text-[10px] sm:text-sm text-muted-foreground">
                  {selectedProduct.customText.uploadSubheadline}
                </p>
              )}
            </div>

            {/* Consent Checkboxes - ABOVE upload area */}
            <div className="mb-3 sm:mb-4">
              <ConsentSection
                acceptedA={acceptedA}
                acceptedB={acceptedB}
                acceptedC={acceptedC}
                onConsentAChange={setAcceptedA}
                onConsentBChange={setAcceptedB}
                onConsentCChange={setAcceptedC}
                showGuardianConsent={requiresGuardianConsent}
              />
            </div>

            {/* Upload Section - disabled until consents accepted */}
            <UploadSection 
              onFileSelect={handleFileSelect} 
              disabled={!consentsAccepted}
              customSubtitle={isFamilyCategory ? 'Upload one or more photos – people and pets welcome.' : undefined}
            />

            {/* 24-hour deletion notice */}
            <p className="text-center text-xs text-muted-foreground mt-2 sm:mt-3">
              Photos automatically deleted after 24 hours
            </p>

            {/* Feature Bullets - single line on mobile */}
            <div className="mt-3 sm:mt-4 flex justify-center gap-x-2 sm:gap-x-4">
              {[
                'Instant preview',
                'Free to try',
                '40K+ portraits',
              ].map((feature, i) => (
                <div key={feature} className="flex items-center gap-1 text-[9px] sm:text-xs text-muted-foreground whitespace-nowrap">
                  <Check className="size-2.5 sm:size-3 text-foreground shrink-0" />
                  {feature}
                </div>
              ))}
            </div>

            {/* Example Portraits Section */}
            {state.productId && (() => {
              const selectedProduct = PRODUCTS.find(p => p.id === state.productId)
              if (!selectedProduct?.exampleImages || selectedProduct.exampleImages.length === 0) return null
              return (
                <div className="mt-4 sm:mt-6">
                  <h2 className="font-serif text-sm sm:text-lg font-bold text-center mb-2 sm:mb-3">
                    Example Portraits
                  </h2>
                  {/* 2 columns on mobile, 3 on desktop */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                    {selectedProduct.exampleImages.slice(0, 3).map((img, index) => (
                      <div
                        key={index}
                        className={cn(
                          "aspect-[3/4] relative rounded-lg overflow-hidden bg-gradient-to-br from-pink-100 to-amber-100",
                          // Hide 3rd image on mobile
                          index === 2 && "hidden sm:block"
                        )}
                      >
                        <Image
                          src={img || "/placeholder.svg"}
                          alt={`${selectedProduct.name} example ${index + 1}`}
                          fill
                          className="object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `/placeholder.svg?height=400&width=300&text=Example ${index + 1}`
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}

            {/* Trustpilot Reviews Section */}
            <div className="mt-4 sm:mt-6 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <div className="flex items-center gap-1">
                <svg className="size-4 text-emerald-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <span className="font-semibold text-emerald-600">Trustpilot</span>
              </div>
              <span className="text-muted-foreground">|</span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="size-3 sm:size-4 text-emerald-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <span className="text-muted-foreground">4.8/5</span>
            </div>
          </div>
        )}

        {/* Navigation Buttons - hide during generation and on step 0 */}
        {!isGenerating && state.step > 0 && (
          <div className="flex justify-between items-center mt-4 sm:mt-6 pt-4 sm:pt-6 border-t">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="gap-1.5 text-xs sm:text-sm h-8 sm:h-9 px-2 sm:px-3"
            >
              <ArrowLeft className="size-3.5 sm:size-4" />
              Back
            </Button>
            <div className="text-xs sm:text-sm text-muted-foreground">
              {consentsAccepted 
                ? 'Upload to continue' 
                : 'Accept terms to upload'}
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  )
}
