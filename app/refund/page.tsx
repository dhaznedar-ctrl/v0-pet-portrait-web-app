import { PageLayout } from '@/components/layout/page-layout'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function RefundPage() {
  return (
    <PageLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-8">Refund Policy</h1>
        
        <div className="prose prose-gray max-w-none">
          <p className="text-muted-foreground mb-6">
            Last updated: January 2025
          </p>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Digital Products</h2>
            <p className="text-muted-foreground mb-4">
              For digital portrait downloads:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                If you&apos;re not satisfied with your portrait, contact us within 7 days of purchase
              </li>
              <li>We offer one free regeneration with a different style or adjustments</li>
              <li>
                Full refunds are available if we cannot produce a satisfactory result
              </li>
              <li>Refunds are not available after download if the portrait matches specifications</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Physical Products (Prints & Canvas)</h2>
            <p className="text-muted-foreground mb-4">
              For printed products:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                Products damaged during shipping will be replaced at no cost
              </li>
              <li>
                Returns accepted within 14 days of delivery for items in original condition
              </li>
              <li>
                Customer is responsible for return shipping costs unless the product is defective
              </li>
              <li>
                Custom products cannot be returned unless there is a manufacturing defect
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">How to Request a Refund</h2>
            <p className="text-muted-foreground mb-4">
              To request a refund, please contact our support team with:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Your order number</li>
              <li>Email address used for the order</li>
              <li>Reason for the refund request</li>
              <li>Photos of damaged items (if applicable)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Processing Time</h2>
            <p className="text-muted-foreground">
              Refunds are typically processed within 5-7 business days. The time it takes for the 
              refund to appear in your account depends on your payment provider.
            </p>
          </section>

          <div className="mt-12 p-6 bg-muted rounded-lg">
            <h3 className="font-semibold mb-2">Need help with a refund?</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Our support team is here to help you with any issues.
            </p>
            <Button asChild>
              <Link href="/support">Contact Support</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
