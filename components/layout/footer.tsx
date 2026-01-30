import Link from 'next/link'

const footerLinks = [
  { href: '/support', label: 'Contact Us' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/refund', label: 'Refund Policy' },
]

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-6 mb-8">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Brand */}
        <div className="text-center mb-6">
          <span className="font-serif text-2xl font-bold tracking-tight text-muted-foreground/60">
            PET CANVAS
          </span>
        </div>

        {/* Copyright */}
        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Pet Canvas Studio. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
