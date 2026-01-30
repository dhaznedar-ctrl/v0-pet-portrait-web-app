import { PageLayout } from '@/components/layout/page-layout'

export default function TermsPage() {
  return (
    <PageLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-8">Terms of Service</h1>
        
        <div className="prose prose-gray max-w-none">
          <p className="text-muted-foreground mb-6">
            Last updated: January 2025
          </p>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By using Pet Canvas Studio, you agree to these Terms of Service. If you do not 
              agree to these terms, please do not use our service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">2. Service Description</h2>
            <p className="text-muted-foreground">
              Pet Canvas Studio provides AI-powered pet portrait generation services. We transform 
              your pet photos into artistic portraits using advanced AI technology.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">3. User Responsibilities</h2>
            <p className="text-muted-foreground mb-4">
              You agree to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Only upload photos you own or have permission to use</li>
              <li>Not upload inappropriate, illegal, or harmful content</li>
              <li>Provide accurate information for orders and shipping</li>
              <li>Not attempt to circumvent our service limitations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">4. Intellectual Property</h2>
            <p className="text-muted-foreground">
              Generated artwork is licensed to you for personal, non-commercial use. Pet Canvas 
              Studio retains rights to use generated artwork for promotional and service improvement 
              purposes. You may not resell or commercially distribute the artwork without permission.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">5. Limitation of Liability</h2>
            <p className="text-muted-foreground">
              Pet Canvas Studio is provided &quot;as is&quot; without warranties of any kind. We are not 
              liable for any indirect, incidental, or consequential damages arising from your use 
              of our service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">6. Contact</h2>
            <p className="text-muted-foreground">
              For questions about these Terms, contact us at{' '}
              <a href="mailto:legal@petcanvas.art" className="text-foreground underline">
                legal@petcanvas.art
              </a>
            </p>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}
