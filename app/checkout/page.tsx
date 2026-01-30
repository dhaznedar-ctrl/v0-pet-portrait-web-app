'use client'

import React from "react"

import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { PageLayout } from '@/components/layout/page-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { CreditCard, Lock, ShieldCheck, ArrowLeft } from 'lucide-react'
import { Stepper } from '@/components/create/stepper'

const STEPS = [
  { id: 'theme', label: 'Choose Theme' },
  { id: 'upload', label: 'See Masterpiece' },
  { id: 'order', label: 'Download or Order Print' },
]

const COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'AU', name: 'Australia' },
  { code: 'TR', name: 'Turkey' },
]

function CheckoutContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const type = searchParams.get('type') || 'digital'
  const size = searchParams.get('size') || ''
  const frame = searchParams.get('frame') || 'none'
  const price = searchParams.get('price') || '29'
  const jobId = searchParams.get('jobId') || ''

  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'US',
    cardNumber: '',
    expiry: '',
    cvc: '',
  })

  const isPhysical = type === 'print' || type === 'canvas'
  const finalPrice = Number.parseInt(price, 10)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(' ') : value
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`
    }
    return v
  }

  const validateForm = () => {
    if (!formData.email.includes('@')) {
      toast.error('Please enter a valid email address')
      return false
    }
    if (isPhysical) {
      if (!formData.firstName || !formData.lastName) {
        toast.error('Please enter your full name')
        return false
      }
      if (!formData.address || !formData.city || !formData.postalCode) {
        toast.error('Please complete your shipping address')
        return false
      }
    }
    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16) {
      toast.error('Please enter a valid card number')
      return false
    }
    if (!formData.expiry || formData.expiry.length < 5) {
      toast.error('Please enter a valid expiry date')
      return false
    }
    if (!formData.cvc || formData.cvc.length < 3) {
      toast.error('Please enter a valid CVC')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsProcessing(true)
    
    try {
      // Call the checkout API
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          jobId: jobId || `job_${Date.now()}`,
          productType: type,
          size: size || undefined,
          frameOption: frame,
          amount: isPhysical && finalPrice < 150 ? finalPrice + 9.99 : finalPrice,
          currency: 'USD',
          shippingAddress: isPhysical ? {
            firstName: formData.firstName,
            lastName: formData.lastName,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            postalCode: formData.postalCode,
            country: formData.country,
          } : undefined,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Payment failed')
      }

      toast.success('Payment successful!')
      
      // Redirect to success page or Stripe checkout URL
      if (data.redirectUrl) {
        router.push(data.redirectUrl)
      } else {
        router.push(`/success?type=${type}&orderId=${data.orderId}`)
      }
    } catch (error) {
      console.error('Checkout error:', error)
      toast.error(error instanceof Error ? error.message : 'Payment failed. Please try again.')
      setIsProcessing(false)
      // Redirect to cancelled page after showing error
      router.push(`/checkout/cancelled?jobId=${jobId}`)
    }
  }

  const getProductName = () => {
    switch (type) {
      case 'digital':
        return 'Instant Digital Masterpiece'
      case 'print':
        return `Poster Print (${size})`
      case 'canvas':
        return `Canvas (${size})`
      default:
        return 'Pet Portrait'
    }
  }

  const getFrameName = () => {
    if (frame === 'none') return type === 'canvas' ? 'Stretched Canvas' : 'No Frame'
    return frame === 'white' ? 'White Frame' : 'Black Frame'
  }

  const handleGoBack = () => {
    router.back()
  }

  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Stepper - Step 3 */}
        <Stepper steps={STEPS} currentStep={2} />

        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={handleGoBack}
          className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Portrait
        </Button>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-center mb-8">
          Secure Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <Card className="p-6">
                <h2 className="font-semibold text-lg mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {"We'll send your order confirmation and download link here"}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Shipping Address - only for physical products */}
              {isPhysical && (
                <Card className="p-6">
                  <h2 className="font-semibold text-lg mb-4">Shipping Address</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        placeholder="Street address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">State / Province</Label>
                        <Input
                          id="state"
                          value={formData.state}
                          onChange={(e) => handleInputChange('state', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="postalCode">Postal Code</Label>
                        <Input
                          id="postalCode"
                          value={formData.postalCode}
                          onChange={(e) => handleInputChange('postalCode', e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="country">Country</Label>
                        <Select
                          value={formData.country}
                          onValueChange={(value) => handleInputChange('country', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {COUNTRIES.map((country) => (
                              <SelectItem key={country.code} value={country.code}>
                                {country.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {/* Payment Information */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-lg">Payment Information</h2>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Lock className="size-4" />
                    <span>Secure & Encrypted</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative">
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange('cardNumber', formatCardNumber(e.target.value))}
                        maxLength={19}
                        required
                      />
                      <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        value={formData.expiry}
                        onChange={(e) => handleInputChange('expiry', formatExpiry(e.target.value))}
                        maxLength={5}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvc">CVC</Label>
                      <Input
                        id="cvc"
                        placeholder="123"
                        value={formData.cvc}
                        onChange={(e) => handleInputChange('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))}
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>{getProductName()}</span>
                  </div>
                  {isPhysical && (
                    <div className="flex justify-between text-muted-foreground">
                      <span>Frame: {getFrameName()}</span>
                    </div>
                  )}
                </div>

                <Separator className="my-4" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${finalPrice}</span>
                  </div>
                  {isPhysical && (
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span>{finalPrice >= 150 ? 'FREE' : '$9.99'}</span>
                    </div>
                  )}
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>${isPhysical && finalPrice < 150 ? finalPrice + 9.99 : finalPrice}</span>
                </div>

                <Button 
                  type="submit" 
                  className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white"
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Processing...' : `Pay $${isPhysical && finalPrice < 150 ? finalPrice + 9.99 : finalPrice}`}
                </Button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="size-4" />
                  <span>100% Secure Checkout</span>
                </div>

                {isPhysical && (
                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Free shipping on orders over $150 USD
                    <br />
                    Estimated delivery: 7-12 days
                  </p>
                )}
              </Card>
            </div>
          </div>
        </form>
      </div>
    </PageLayout>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  )
}
