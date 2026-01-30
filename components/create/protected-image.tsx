'use client'

import { useEffect, useRef } from 'react'

interface ProtectedImageProps {
  src: string
  alt: string
  watermarkText?: string
  className?: string
  showWatermark?: boolean
}

export function ProtectedImage({
  src,
  alt,
  watermarkText = 'PetCanvas',
  className = '',
  showWatermark = true,
}: ProtectedImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    
    img.onload = () => {
      // Set canvas size
      canvas.width = img.width
      canvas.height = img.height

      // Draw the image
      ctx.drawImage(img, 0, 0)

      // Add watermark if enabled
      if (!showWatermark) return
      
      ctx.save()
      ctx.globalAlpha = 0.30 // 30% opacity
      ctx.fillStyle = '#FFFFFF' // White color
      
      // Calculate font size based on image dimensions
      const fontSize = Math.max(img.width / 18, 14)
      ctx.font = `bold ${fontSize}px sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      // Measure text width for proper spacing
      const textWidth = ctx.measureText(watermarkText).width
      const textHeight = fontSize * 1.2

      // Calculate step sizes to fill entire image without gaps
      const stepX = textWidth + 20 // Small gap between texts horizontally
      const stepY = textHeight + 8 // Minimal gap between rows

      ctx.translate(img.width / 2, img.height / 2)
      ctx.rotate(-Math.PI / 6) // -30 degrees

      // Cover the entire diagonal area
      const diagonal = Math.sqrt(img.width ** 2 + img.height ** 2) * 1.5

      for (let y = -diagonal; y < diagonal; y += stepY) {
        for (let x = -diagonal; x < diagonal; x += stepX) {
          ctx.fillText(watermarkText, x, y)
        }
      }

      ctx.restore()
    }

    img.src = src
  }, [src, watermarkText, showWatermark])

  return (
    <div
      className={`relative select-none ${className}`}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain pointer-events-none"
        aria-label={alt}
      />
      {/* Invisible overlay to prevent easy image download */}
      <div className="absolute inset-0" />
    </div>
  )
}
