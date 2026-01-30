export interface ArtStyle {
  id: string
  name: string
  description: string
  image: string
  promptTemplate: {
    system: string
    user: string
  }
}

export interface Product {
  id: string
  name: string
  description: string
  image: string
  category?: 'pets' | 'family' | 'kids'
  exampleImages?: string[]
  // Admin-configurable text for each product
  customText?: {
    uploadHeadline?: string
    uploadSubheadline?: string
  }
}

export interface PricingOption {
  id: string
  name: string
  size: string
  price: number
  originalPrice?: number
  description: string
  features: string[]
  category: 'digital' | 'print' | 'canvas'
  popular?: boolean
}

export interface FrameOption {
  id: string
  name: string
  priceMultiplier?: number
  swatchImage?: string
}

export interface ConsentPayload {
  acceptedA: boolean
  acceptedB: boolean
  acceptedC: boolean
  consentVersion: string
  timestamp: string
  userAgent: string
}

export interface Job {
  id: string
  status: 'queued' | 'processing' | 'completed' | 'failed'
  progress: number
  message?: string
  outputUrl?: string
  error?: string
  createdAt: string
  updatedAt: string
}

export interface CreateFlowState {
  step: number
  productId: string | null
  uploadedFile: File | null
  uploadedPreviewUrl: string | null
  uploadId: string | null
  styleId: string | null
  consents: ConsentPayload | null
  email: string
  jobId: string | null
  orderId: string | null
  generatedImageUrl: string | null
  selectedPricing: PricingOption | null
  selectedFrame: FrameOption | null
}
