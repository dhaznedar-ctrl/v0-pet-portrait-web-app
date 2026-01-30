import Link from 'next/link'
import { PageLayout } from '@/components/layout/page-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, Download, Frame, Palette } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const pricingTiers = [
  {
    name: 'Digital',
    price: 29,
    originalPrice: 39,
    icon: Download,
    description: 'High-resolution digital file',
    features: [
      'Instant download',
      'No watermark',
      'High-resolution PNG',
      'Print at home or local shop',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Poster Print',
    price: 45,
    originalPrice: 59,
    icon: Frame,
    description: 'Museum-quality print',
    features: [
      'Premium archival paper',
      'Fade-resistant inks',
      'Multiple sizes available',
      'Ready to frame',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Canvas',
    price: 85,
    originalPrice: 111,
    icon: Palette,
    description: 'Gallery-wrapped canvas',
    features: [
      'Gallery-wrapped edges',
      'Professional quality',
      'Ready to hang',
      'Makes a great gift',
    ],
    cta: 'Get Started',
    popular: true,
  },
]

const faqs = [
  {
    question: 'How long does it take to create my portrait?',
    answer:
      'Your digital portrait is generated in about 60 seconds! For physical prints and canvases, production takes 2-3 business days, plus shipping time.',
  },
  {
    question: 'What photo should I use?',
    answer:
      "Use a well-lit photo where your pet's face is clearly visible. Avoid blurry images or photos where your pet's face is partially hidden. Front-facing photos work best!",
  },
  {
    question: 'Can I get a refund?',
    answer:
      "We offer a satisfaction guarantee. If you're not happy with your portrait, contact us within 7 days and we'll work with you to make it right or provide a refund for digital products. Physical products may be returned in their original condition.",
  },
  {
    question: 'How do print sizes work?',
    answer:
      'We offer multiple sizes: 12x18" ($45), 18x24" ($95), and 24x36" ($145). Canvas sizes start at 12x18" ($85) and go up to 24x36" ($185). All prints are museum-quality.',
  },
  {
    question: 'Can I order multiple portraits?',
    answer:
      'Yes! Each portrait is priced individually. Simply go through the creation process for each pet you want to feature.',
  },
  {
    question: 'Where do you ship?',
    answer:
      'We currently ship to the United States, Canada, UK, and most European countries. Shipping times vary by location. Digital downloads are available worldwide.',
  },
]

export default function PricingPage() {
  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create your pet&apos;s portrait for free. Only pay when you&apos;re happy with the result.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.name}
              className={`relative p-6 flex flex-col ${
                tier.popular ? 'ring-2 ring-foreground' : ''
              }`}
            >
              {tier.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-background">
                  MOST POPULAR
                </Badge>
              )}

              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <tier.icon className="size-6 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-1">{tier.name}</h3>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </div>

              <div className="text-center mb-6">
                <span className="text-muted-foreground line-through text-sm mr-2">
                  ${tier.originalPrice}
                </span>
                <span className="text-4xl font-bold">${tier.price}</span>
              </div>

              <ul className="space-y-3 mb-6 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="size-4 text-foreground shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={tier.popular ? 'default' : 'outline'}
                className="w-full"
              >
                <Link href="/create">{tier.cta}</Link>
              </Button>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </PageLayout>
  )
}
