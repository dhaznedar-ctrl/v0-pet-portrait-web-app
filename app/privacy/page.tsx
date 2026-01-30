import { PageLayout } from '@/components/layout/page-layout'

export default function PrivacyPage() {
  return (
    <PageLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <div className="prose prose-gray max-w-none">
          <p className="text-muted-foreground mb-6">
            Last updated: January 2025
          </p>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">1. Information We Collect</h2>
            <p className="text-muted-foreground mb-4">
              We collect information you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Email address when you create a portrait</li>
              <li>Photos you upload for portrait generation</li>
              <li>Payment information (processed securely by our payment providers)</li>
              <li>Shipping address for physical orders</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">2. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Generate and deliver your pet portraits</li>
              <li>Process payments and fulfill orders</li>
              <li>Send order confirmations and updates</li>
              <li>Improve our AI models and services</li>
              <li>Respond to customer support requests</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">3. Data Retention</h2>
            <p className="text-muted-foreground">
              Uploaded photos are automatically deleted after 24 hours. Generated portraits are 
              stored securely and linked to your account. You may request deletion of your data 
              at any time by contacting us.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">4. Data Security</h2>
            <p className="text-muted-foreground">
              We implement industry-standard security measures to protect your personal information. 
              IP addresses are hashed for privacy. Payment data is processed securely by our 
              PCI-compliant payment providers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">5. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:privacy@petcanvas.art" className="text-foreground underline">
                privacy@petcanvas.art
              </a>
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}
