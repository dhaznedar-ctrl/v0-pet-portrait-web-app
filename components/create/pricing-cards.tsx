'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PRICING_OPTIONS, PRINT_SIZES, FRAME_OPTIONS, CANVAS_FRAME_OPTIONS } from '@/lib/constants'
import type { PricingOption, FrameOption } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Check, Download, ImageIcon, Frame, Truck } from 'lucide-react'
import Image from 'next/image'

interface PricingCardsProps {
  onSelect: (option: PricingOption, frame: FrameOption, size: string) => void
}

export function PricingCards({ onSelect }: PricingCardsProps) {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    'print-12x18': '12x18',
    'canvas-12x18': '12x18',
  })
  const [selectedFrames, setSelectedFrames] = useState<Record<string, string>>({
    'print-12x18': 'none',
    'canvas-12x18': 'none',
  })

  const getBasePrice = (option: PricingOption) => {
    if (option.category === 'digital') return option.price
    const sizeId = selectedSizes[option.id] || '12x18'
    const sizeModifier = PRINT_SIZES.find((s) => s.id === sizeId)?.priceModifier || 0
    return option.price + sizeModifier
  }

  const getPriceForOption = (option: PricingOption) => {
    const basePrice = getBasePrice(option)
    if (option.category === 'digital') return basePrice
    
    const frameId = selectedFrames[option.id] || 'none'
    const frameOptions = option.category === 'canvas' ? CANVAS_FRAME_OPTIONS : FRAME_OPTIONS
    const frame = frameOptions.find((f) => f.id === frameId)
    const multiplier = frame?.priceMultiplier || 1
    
    return Math.round(basePrice * multiplier)
  }

  const handleBuy = (option: PricingOption) => {
    const frameId = selectedFrames[option.id] || 'none'
    const sizeId = option.category === 'digital' 
      ? 'digital' 
      : (selectedSizes[option.id] || '12x18')
    const frame = option.category === 'canvas'
      ? CANVAS_FRAME_OPTIONS.find((f) => f.id === frameId)!
      : FRAME_OPTIONS.find((f) => f.id === frameId)!
    
    // Go directly to checkout
    onSelect(option, frame, sizeId)
  }

  const getDisplayName = (option: PricingOption) => {
    if (option.category === 'digital') return 'Instant Digital Masterpiece'
    if (option.category === 'canvas') return 'Stretched Canvas'
    return option.name
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 pt-2 sm:pt-4 overflow-visible">
      {PRICING_OPTIONS.map((option) => {
        const isDigital = option.category === 'digital'
        const isCanvas = option.category === 'canvas'
        const isPrint = option.category === 'print'
        
        return (
          <Card
            key={option.id}
            className={cn(
              'relative flex flex-col pt-3 sm:pt-4',
              isDigital && 'ring-2 ring-emerald-500',
              isCanvas && 'ring-2 ring-purple-500'
            )}
          >
            {/* Most Popular badge for Digital */}
            {isDigital && (
              <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-10 bg-emerald-500 text-white px-2 py-0.5 text-[10px] sm:text-xs sm:px-3 sm:py-1">
                Most Popular
              </Badge>
            )}
            
            {/* Best Gift badge for Canvas */}
            {isCanvas && (
              <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-10 bg-gradient-to-r from-orange-400 to-orange-500 text-white px-2 py-0.5 text-[10px] sm:text-xs sm:px-3 sm:py-1">
                Best Gift
              </Badge>
            )}

            <div className="p-3 sm:p-5 flex-1 flex flex-col">
              {/* Icon */}
              <div className="flex justify-center mb-2 sm:mb-3">
                {isDigital ? (
                  <Download className="size-7 sm:size-9 text-muted-foreground" />
                ) : isPrint ? (
                  <ImageIcon className="size-7 sm:size-9 text-muted-foreground" />
                ) : (
                  <Frame className="size-7 sm:size-9 text-muted-foreground" />
                )}
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base font-semibold text-center mb-1 sm:mb-2">{getDisplayName(option)}</h3>

              {/* Price */}
              <div className="text-center mb-2 sm:mb-3">
                {option.originalPrice && (
                  <span className="text-xs sm:text-sm text-muted-foreground line-through mr-1 sm:mr-2">
                    ${option.originalPrice}
                  </span>
                )}
                <span className={cn(
                  'text-2xl sm:text-3xl font-bold',
                  isCanvas && 'text-purple-600'
                )}>
                  ${getPriceForOption(option)}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-muted-foreground text-center mb-3 sm:mb-4">
                {option.description}
              </p>

              {/* Size selector for print/canvas */}
              {!isDigital && (
                <div className="mb-2 sm:mb-3">
                  <p className="text-xs text-muted-foreground mb-1">Size</p>
                  <Select
                    value={selectedSizes[option.id]}
                    onValueChange={(value) =>
                      setSelectedSizes((prev) => ({ ...prev, [option.id]: value }))
                    }
                  >
                    <SelectTrigger className="w-full bg-muted/50 h-8 sm:h-9 text-xs sm:text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PRINT_SIZES.map((size) => (
                        <SelectItem key={size.id} value={size.id} className="text-xs sm:text-sm">
                          {size.label}
                          {size.priceModifier > 0 && ` (+$${size.priceModifier})`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Features - more compact */}
              <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
                {option.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-1.5 text-xs sm:text-sm">
                    <Check className="size-3 sm:size-4 text-emerald-600 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Frame options for print/canvas - compact */}
              {!isDigital && (
                <div className="mb-2 sm:mb-3">
                  <p className="text-xs text-muted-foreground mb-1">Frame</p>
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {(isCanvas ? CANVAS_FRAME_OPTIONS : FRAME_OPTIONS).map(
                      (frame) => (
                        <button
                          key={frame.id}
                          type="button"
                          className={cn(
                            'flex flex-col items-center gap-0.5 p-1 sm:p-1.5 border rounded-md transition-all',
                            selectedFrames[option.id] === frame.id
                              ? 'border-foreground ring-1 ring-foreground/20'
                              : 'border-border hover:border-foreground/50'
                          )}
                          onClick={() =>
                            setSelectedFrames((prev) => ({ ...prev, [option.id]: frame.id }))
                          }
                        >
                          {frame.swatchImage ? (
                            <div className="w-7 h-7 sm:w-8 sm:h-8 relative rounded overflow-hidden">
                              <Image
                                src={frame.swatchImage || "/placeholder.svg"}
                                alt={frame.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-muted flex items-center justify-center">
                              <span className="text-[9px] sm:text-[10px] text-muted-foreground">None</span>
                            </div>
                          )}
                          <span className="text-[9px] sm:text-[10px] font-medium">
                            {frame.name.replace(' Frame', '').replace('Stretched ', '')}
                          </span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Shipping info for physical products - compact */}
              {!isDigital && (
                <div className="mb-2 sm:mb-3 p-2 bg-muted/50 rounded-md">
                  <p className="text-xs font-medium flex items-center gap-1.5">
                    <Truck className="size-3 sm:size-3.5" />
                    <span>Free Shipping Over $150</span>
                  </p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground ml-4 sm:ml-5">
                    Delivery: 7-12 days
                  </p>
                </div>
              )}
              
              {/* Digital download extras for physical */}
              {!isDigital && (
                <p className="text-xs text-emerald-600 text-center mb-2 sm:mb-3">
                  + Includes digital download
                </p>
              )}

              {/* CTA Button */}
              <Button
                onClick={() => handleBuy(option)}
                variant={isDigital ? 'default' : 'outline'}
                size="sm"
                className={cn(
                  'w-full mt-auto h-8 sm:h-9 text-xs sm:text-sm',
                  isDigital 
                    ? 'bg-foreground text-background hover:bg-foreground/90' 
                    : 'bg-transparent'
                )}
              >
                {isDigital ? 'Download Now' : isPrint ? 'Order Poster Print' : 'Order Canvas Print'}
              </Button>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
