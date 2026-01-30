import { PageLayout } from '@/components/layout/page-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Mail, Clock, MessageSquare } from 'lucide-react'

export default function SupportPage() {
  return (
    <PageLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-muted-foreground">
            We&apos;re here to help with any questions about your pet portrait
          </p>
        </div>

        <Card className="p-8">
          <div className="space-y-8">
            {/* Email Contact */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0">
                <Mail className="size-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email Support</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  For order inquiries, technical issues, or general questions
                </p>
                <a
                  href="mailto:support@petcanvas.art"
                  className="text-foreground font-medium hover:underline"
                >
                  support@petcanvas.art
                </a>
              </div>
            </div>

            {/* Response Time */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0">
                <Clock className="size-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Response Time</h3>
                <p className="text-muted-foreground text-sm">
                  We typically respond within 24 hours during business days.
                  For urgent print orders, please include your order number in the subject line.
                </p>
              </div>
            </div>

            {/* Common Questions */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0">
                <MessageSquare className="size-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Before You Contact Us</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Please include the following in your message:
                </p>
                <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                  <li>Your order number (if applicable)</li>
                  <li>Email address used for the order</li>
                  <li>A brief description of your issue or question</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Action */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Want to track an existing order?
          </p>
          <Button variant="outline" asChild>
            <a href="/track">Track My Order</a>
          </Button>
        </div>
      </div>
    </PageLayout>
  )
}
