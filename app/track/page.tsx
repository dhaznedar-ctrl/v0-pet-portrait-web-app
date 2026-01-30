'use client'

import React from "react"

import { useState } from 'react'
import { PageLayout } from '@/components/layout/page-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Search, Package, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function TrackOrderPage() {
  const [email, setEmail] = useState('')
  const [orderId, setOrderId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [orderStatus, setOrderStatus] = useState<null | {
    id: string
    status: string
    createdAt: string
    estimatedDelivery?: string
  }>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !orderId) {
      toast.error('Please enter both email and order ID')
      return
    }

    setIsLoading(true)

    // Mock API call - in real app this would hit the backend
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock response
    setOrderStatus({
      id: orderId,
      status: 'processing',
      createdAt: new Date().toISOString(),
      estimatedDelivery: 'Feb 7 - 9, 2025',
    })

    setIsLoading(false)
  }

  return (
    <PageLayout>
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
            Track My Order
          </h1>
          <p className="text-muted-foreground">
            Enter your email and order ID to check your order status
          </p>
        </div>

        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="orderId">Order ID</Label>
              <Input
                id="orderId"
                type="text"
                placeholder="e.g., ORD-12345678"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="mt-2"
              />
            </div>

            <Button type="submit" className="w-full gap-2" disabled={isLoading}>
              <Search className="size-4" />
              {isLoading ? 'Searching...' : 'Track Order'}
            </Button>
          </form>
        </Card>

        {/* Order Status Display */}
        {orderStatus && (
          <Card className="mt-6 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <Package className="size-5 text-amber-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Order {orderStatus.id}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Status:{' '}
                  <span className="font-medium text-amber-600 capitalize">
                    {orderStatus.status}
                  </span>
                </p>

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="text-muted-foreground">Ordered:</span>{' '}
                    {new Date(orderStatus.createdAt).toLocaleDateString()}
                  </p>
                  {orderStatus.estimatedDelivery && (
                    <p>
                      <span className="text-muted-foreground">
                        Estimated Delivery:
                      </span>{' '}
                      {orderStatus.estimatedDelivery}
                    </p>
                  )}
                </div>

                <div className="mt-4 p-3 bg-muted rounded-md flex items-start gap-2">
                  <AlertCircle className="size-4 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground">
                    Tracking information will be updated once your order ships.
                    You&apos;ll receive an email with tracking details.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Help Link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Can&apos;t find your order?
          </p>
          <Button variant="link" asChild>
            <a href="/support">Contact Support</a>
          </Button>
        </div>
      </div>
    </PageLayout>
  )
}
