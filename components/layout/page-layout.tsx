import React from "react"
import { PromoBar } from './promo-bar'
import { Header } from './header'
import { Footer } from './footer'

interface PageLayoutProps {
  children: React.ReactNode
  showPromoBar?: boolean
}

export function PageLayout({ children, showPromoBar = true }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {showPromoBar && <PromoBar />}
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
