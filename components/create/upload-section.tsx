'use client'

import React from "react"

import { useState, useEffect, useCallback } from 'react'
import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { UPLOAD_GUIDANCE_TEXTS, MAX_FILE_SIZE, ACCEPTED_FILE_TYPES } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface UploadSectionProps {
  onFileSelect: (file: File) => void
  disabled?: boolean
  customSubtitle?: string
}

export function UploadSection({ onFileSelect, disabled = false, customSubtitle }: UploadSectionProps) {
  const [guidanceIndex, setGuidanceIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setGuidanceIndex((prev) => (prev + 1) % UPLOAD_GUIDANCE_TEXTS.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const validateFile = useCallback((file: File): boolean => {
    if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
      toast.error('Please upload a JPG or PNG image')
      return false
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error('File size must be under 10MB')
      return false
    }
    return true
  }, [])

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file && validateFile(file)) {
        onFileSelect(file)
      }
    },
    [onFileSelect, validateFile]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files?.[0]
      if (file && validateFile(file)) {
        onFileSelect(file)
      }
    },
    [onFileSelect, validateFile]
  )

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  return (
    <div
      className={cn(
        'py-5 px-4 sm:py-6 sm:px-6 rounded-xl transition-all relative',
        isDragging && !disabled && 'border-emerald-500 bg-emerald-50/50',
        disabled ? 'bg-muted/30' : 'bg-slate-100/80'
      )}
      onDrop={disabled ? undefined : handleDrop}
      onDragOver={disabled ? undefined : handleDragOver}
      onDragLeave={disabled ? undefined : handleDragLeave}
    >
      <div className={cn(
        'flex flex-col items-center text-center transition-opacity',
        disabled && 'opacity-40'
      )}>
        {/* Paw icon with plus badge - compact version */}
        <div className="relative mb-2 sm:mb-3">
          <div className={cn(
            'w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center transition-colors',
            disabled ? 'bg-muted' : 'bg-slate-200/70'
          )}>
            {/* Paw print icon */}
            <svg 
              className={cn(
                'size-7 sm:size-8 transition-colors',
                disabled ? 'text-muted-foreground/40' : 'text-slate-500'
              )}
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              {/* Main paw pad */}
              <ellipse cx="12" cy="15" rx="4" ry="3.5"/>
              {/* Top left toe */}
              <ellipse cx="7" cy="9" rx="2" ry="2.5" transform="rotate(-15 7 9)"/>
              {/* Top right toe */}
              <ellipse cx="17" cy="9" rx="2" ry="2.5" transform="rotate(15 17 9)"/>
              {/* Bottom left toe */}
              <ellipse cx="5.5" cy="13" rx="1.5" ry="2" transform="rotate(-30 5.5 13)"/>
              {/* Bottom right toe */}
              <ellipse cx="18.5" cy="13" rx="1.5" ry="2" transform="rotate(30 18.5 13)"/>
            </svg>
          </div>
          {!disabled && (
            <div className="absolute -top-0.5 -right-0.5 w-5 h-5 sm:w-6 sm:h-6 bg-emerald-500 rounded-full flex items-center justify-center shadow-sm">
              <span className="text-white text-xs sm:text-sm font-bold">+</span>
            </div>
          )}
        </div>

        <h3 className="text-sm sm:text-base font-semibold">Upload Photo</h3>
        
        {/* Custom subtitle or rotating guidance text */}
        {customSubtitle ? (
          <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5 mb-1.5">
            {customSubtitle}
          </p>
        ) : (
          <p className="text-[11px] sm:text-xs text-emerald-600 h-4 mt-0.5 mb-1.5 transition-opacity duration-500">
            {UPLOAD_GUIDANCE_TEXTS[guidanceIndex]}
          </p>
        )}

        {/* File format notice */}
        <p className="text-[10px] sm:text-xs text-muted-foreground mb-2 sm:mb-3">JPG/PNG only, max 10MB</p>

        <label className={disabled ? 'cursor-not-allowed' : 'cursor-pointer'}>
          <input
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleFileChange}
            className="sr-only"
            disabled={disabled}
          />
          <Button
            asChild
            size="sm"
            className={cn(
              'cursor-pointer h-8 sm:h-9 text-xs sm:text-sm',
              disabled 
                ? 'bg-muted text-muted-foreground pointer-events-none' 
                : 'bg-foreground text-background hover:bg-foreground/90'
            )}
          >
            <span>Choose File</span>
          </Button>
        </label>
      </div>
    </div>
  )
}
