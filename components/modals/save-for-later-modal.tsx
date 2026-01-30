'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Mail } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

interface SaveForLaterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  jobId: string
}

export function SaveForLaterModal({ open, onOpenChange, jobId }: SaveForLaterModalProps) {
  const [email, setEmail] = useState('')
  const [marketingConsent, setMarketingConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSave = async () => {
    if (!email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }

    setIsSubmitting(true)

    // In production, this would call an API to save the portrait link
    // For now, simulate a successful save
    setTimeout(() => {
      toast.success('Portrait saved!', {
        description: 'Check your email for the link to your portrait.',
      })
      setIsSubmitting(false)
      onOpenChange(false)
      setEmail('')
      setMarketingConsent(false)
    }, 1000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-serif text-xl">
            <Mail className="size-5" />
            Save for Later
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <p className="text-muted-foreground text-sm">
            Not ready to buy? We&apos;ll email you a link to come back to your portrait.
          </p>

          <div className="space-y-2">
            <Label htmlFor="save-email">Email Address</Label>
            <Input
              id="save-email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="marketing-consent"
              checked={marketingConsent}
              onCheckedChange={(checked) => setMarketingConsent(checked === true)}
              className="mt-0.5"
            />
            <Label htmlFor="marketing-consent" className="text-sm text-muted-foreground cursor-pointer leading-relaxed">
              I agree to receive marketing emails from PetCanvasArt. You can unsubscribe anytime.
            </Label>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSubmitting}
              className="flex-1 bg-foreground text-background hover:bg-foreground/90"
            >
              {isSubmitting ? 'Saving...' : 'Save My Portrait'}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            By saving, you agree to our{' '}
            <Link href="/privacy" className="underline hover:text-foreground">
              Privacy Policy
            </Link>
            . Your portrait link expires in 3 days.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
