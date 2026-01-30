'use client'

import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

interface Step {
  id: string
  label: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  onStepClick?: (stepIndex: number) => void
}

export function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  return (
    <nav aria-label="Progress" className="flex justify-center mb-3 sm:mb-5">
      <ol className="inline-flex items-center">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const canClick = isCompleted && onStepClick

          return (
            <li key={step.id} className="flex items-center">
              {/* Step circle and label */}
              <button
                type="button"
                onClick={() => canClick && onStepClick(index)}
                disabled={!canClick}
                className={cn(
                  'flex flex-col items-center gap-0.5 transition-opacity',
                  canClick && 'cursor-pointer hover:opacity-70',
                  !canClick && 'cursor-default'
                )}
              >
                <span
                  className={cn(
                    'flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-xs font-medium transition-colors shrink-0',
                    isCompleted && 'bg-foreground text-background',
                    isCurrent && 'bg-foreground text-background',
                    !isCompleted && !isCurrent && 'bg-muted text-muted-foreground'
                  )}
                >
                  {isCompleted ? <Check className="size-3" /> : index + 1}
                </span>
                <span
                  className={cn(
                    'text-[8px] sm:text-[10px] text-center whitespace-nowrap transition-colors leading-tight',
                    (isCompleted || isCurrent) && 'text-foreground font-medium',
                    !isCompleted && !isCurrent && 'text-muted-foreground'
                  )}
                >
                  {step.label}
                </span>
              </button>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'w-6 sm:w-12 h-px mx-1 sm:mx-2 -mt-3 sm:-mt-3.5 transition-colors',
                    isCompleted ? 'bg-foreground' : 'bg-border'
                  )}
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
