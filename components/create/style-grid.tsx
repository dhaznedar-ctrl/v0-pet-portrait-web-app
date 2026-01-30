'use client'

import React from "react"

import { Card } from '@/components/ui/card'
import { ART_STYLES } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Paintbrush, Camera, Sparkles } from 'lucide-react'

interface StyleGridProps {
  selectedStyleId: string | null
  onSelect: (styleId: string) => void
}

const styleIcons: Record<string, React.ReactNode> = {
  'classic-oil': <Paintbrush className="size-8 text-amber-600" />,
  'modern-editorial': <Camera className="size-8 text-slate-600" />,
  'whimsical-pop': <Sparkles className="size-8 text-pink-500" />,
}

export function StyleGrid({ selectedStyleId, onSelect }: StyleGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
      {ART_STYLES.map((style) => (
        <Card
          key={style.id}
          className={cn(
            'cursor-pointer overflow-hidden transition-all hover:shadow-lg p-6 flex flex-col items-center text-center',
            selectedStyleId === style.id && 'ring-2 ring-foreground bg-muted/50'
          )}
          onClick={() => onSelect(style.id)}
        >
          {/* Icon */}
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            {styleIcons[style.id]}
          </div>
          
          {/* Style info */}
          <h3 className="font-semibold text-base mb-2">{style.name}</h3>
          <p className="text-sm text-muted-foreground">
            {style.description}
          </p>
        </Card>
      ))}
    </div>
  )
}
