'use client'

import { useState, useEffect, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

const GENERATION_MESSAGES = [
  'Analyzing your photo...',
  'Detecting unique features...',
  'Applying the Pet Canvas Art style...',
  'Painting initial layers...',
  'Building depth and texture...',
  'Let the magic happen...',
  'Refining brushwork...',
  'Adding final touches...',
  'Almost there...',
]

interface GenerationLoadingProps {
  onComplete?: () => void
  estimatedDuration?: number // in milliseconds
}

export function GenerationLoading({
  onComplete,
  estimatedDuration = 45000, // 45 seconds for demo
}: GenerationLoadingProps) {
  const [progress, setProgress] = useState(0)
  const [messageIndex, setMessageIndex] = useState(0)
  const completedRef = useRef(false)

  useEffect(() => {
    const startTime = Date.now()
    
    // Progress animation - smooth increment towards 100%
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const targetProgress = Math.min((elapsed / estimatedDuration) * 100, 100)
      
      setProgress((prev) => {
        // Smooth easing towards target
        const diff = targetProgress - prev
        const increment = diff * 0.1
        const newProgress = prev + Math.max(increment, 0.5)
        
        // Cap at 100
        if (newProgress >= 100 && !completedRef.current) {
          completedRef.current = true
          clearInterval(progressInterval)
          // Small delay before completing
          setTimeout(() => {
            onComplete?.()
          }, 500)
          return 100
        }
        
        return Math.min(newProgress, 99.9)
      })
    }, 100)

    // Message rotation every 3-4 seconds
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => {
        const next = prev + 1
        return next >= GENERATION_MESSAGES.length ? prev : next
      })
    }, 3500)

    return () => {
      clearInterval(progressInterval)
      clearInterval(messageInterval)
    }
  }, [estimatedDuration, onComplete])

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="font-serif text-2xl sm:text-3xl font-bold text-center mb-8">
        Main character moment loading...
      </h1>

      <Card className="p-8 sm:p-12 shadow-sm">
        {/* Progress bar */}
        <div className="mb-6">
          <Progress value={progress} className="h-2" />
        </div>

        {/* Status message */}
        <div className="text-center">
          <p className="text-lg sm:text-xl mb-3 min-h-[1.75rem] transition-all duration-500 ease-in-out">
            {GENERATION_MESSAGES[messageIndex]}
          </p>
          <p className="text-muted-foreground text-sm">
            {Math.round(progress)}% complete
          </p>
        </div>
      </Card>
    </div>
  )
}
