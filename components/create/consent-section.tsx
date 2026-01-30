'use client'

import { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Info } from 'lucide-react'

interface ConsentSectionProps {
  acceptedA: boolean
  acceptedB: boolean
  acceptedC?: boolean
  onConsentAChange: (checked: boolean) => void
  onConsentBChange: (checked: boolean) => void
  onConsentCChange?: (checked: boolean) => void
  showGuardianConsent?: boolean
}

export function ConsentSection({
  acceptedA,
  acceptedB,
  acceptedC = false,
  onConsentAChange,
  onConsentBChange,
  onConsentCChange,
  showGuardianConsent = false,
}: ConsentSectionProps) {
  const [modalAOpen, setModalAOpen] = useState(false)
  const [modalBOpen, setModalBOpen] = useState(false)
  const [modalCOpen, setModalCOpen] = useState(false)

  return (
    <div className="space-y-2 sm:space-y-3">
      {/* Consent A */}
      <div className="flex items-start gap-2 sm:gap-2.5">
        <Checkbox
          id="consent-a"
          checked={acceptedA}
          onCheckedChange={(checked) => onConsentAChange(checked === true)}
          className="mt-[3px] size-3.5 sm:size-4 shrink-0"
        />
        <div className="flex-1">
          <Label htmlFor="consent-a" className="text-xs sm:text-sm leading-relaxed cursor-pointer inline">
            I confirm that I own or have the rights to use the uploaded photo.{' '}
          </Label>
          <Dialog open={modalAOpen} onOpenChange={setModalAOpen}>
            <DialogTrigger asChild>
              <button type="button" className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs text-emerald-600 hover:underline">
                <Info className="size-2.5 sm:size-3 inline" />
                Learn more
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Photo Rights & Ownership</DialogTitle>
                <DialogDescription className="pt-4 space-y-4">
                  <p>
                    By checking this box, you confirm that you have the legal right to use
                    the uploaded photo. This includes photos that:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>You personally took of your own pet</li>
                    <li>Were taken by a photographer who gave you permission to use them</li>
                    <li>Are in the public domain or licensed for your use</li>
                  </ul>
                  <p>
                    You should NOT upload photos that belong to someone else, photos from
                    stock image websites (unless properly licensed), or any image you do
                    not have explicit permission to use.
                  </p>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Consent B */}
      <div className="flex items-start gap-2 sm:gap-2.5">
        <Checkbox
          id="consent-b"
          checked={acceptedB}
          onCheckedChange={(checked) => onConsentBChange(checked === true)}
          className="mt-[3px] size-3.5 sm:size-4 shrink-0"
        />
        <div className="flex-1">
          <Label htmlFor="consent-b" className="text-xs sm:text-sm leading-relaxed cursor-pointer inline">
            I accept that artwork usage rights belong to Pet Canvas.{' '}
          </Label>
          <Dialog open={modalBOpen} onOpenChange={setModalBOpen}>
            <DialogTrigger asChild>
              <button type="button" className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs text-emerald-600 hover:underline">
                <Info className="size-2.5 sm:size-3 inline" />
                Learn more
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Generated Artwork Rights</DialogTitle>
                <DialogDescription className="pt-4 space-y-4">
                  <p>
                    Pet Canvas retains certain rights to the AI-generated artwork created
                    through our platform. This allows us to:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Use generated artwork for promotional purposes</li>
                    <li>Feature artwork in our gallery or marketing materials</li>
                    <li>Improve our AI models and services</li>
                  </ul>
                  <p>
                    When you purchase your artwork, you receive a personal license to use,
                    display, and print your portrait for non-commercial purposes. You may
                    share it on social media and use it personally, but you may not resell
                    the artwork or use it for commercial purposes without our permission.
                  </p>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Consent C - Guardian consent for Kids/Family category */}
      {showGuardianConsent && (
        <div className="flex items-start gap-2 sm:gap-2.5">
          <Checkbox
            id="consent-c"
            checked={acceptedC}
            onCheckedChange={(checked) => onConsentCChange?.(checked === true)}
            className="mt-[3px] size-3.5 sm:size-4 shrink-0"
          />
          <div className="flex-1">
            <Label htmlFor="consent-c" className="text-xs sm:text-sm leading-relaxed cursor-pointer inline">
              I am the legal guardian of any child in the photo.{' '}
            </Label>
            <Dialog open={modalCOpen} onOpenChange={setModalCOpen}>
              <DialogTrigger asChild>
                <button type="button" className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs text-emerald-600 hover:underline">
                  <Info className="size-2.5 sm:size-3 inline" />
                  Learn more
                </button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Guardian Consent</DialogTitle>
                  <DialogDescription className="pt-4 space-y-4">
                    <p>
                      For portraits of minors, we require confirmation that you are the
                      legal guardian or have explicit permission from the guardian.
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>You must be the parent or legal guardian of the child</li>
                      <li>Or have written permission from the parent/guardian</li>
                      <li>The photo must be used respectfully and appropriately</li>
                    </ul>
                    <p>
                      This policy helps us protect children&apos;s privacy and ensure
                      all portraits are created with proper authorization.
                    </p>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      )}
    </div>
  )
}
