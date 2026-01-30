'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

export function PromoBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-amber-400 text-amber-950 py-1.5 sm:py-2 px-4 text-center relative">
      <span className="font-medium text-[11px] sm:text-sm">Order by Feb 5 for Valentine&apos;s Day Delivery!</span>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
        aria-label="Close promotional banner"
      >
        <X className="size-3.5 sm:size-4" />
      </button>
    </div>
  )
}
