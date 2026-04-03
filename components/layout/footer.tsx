import { Leaf, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-foreground">Veridian</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Award-winning landscape design for distinguished estates. Transforming outdoor spaces since 2009.
            </p>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Services</h3>
            <nav className="flex flex-col gap-2" aria-label="Services">
              <a href="#services" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Hardscaping
              </a>
              <a href="#services" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Garden Design
              </a>
              <a href="#services" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Landscape Lighting
              </a>
              <a href="#services" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Maintenance
              </a>
            </nav>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Company</h3>
            <nav className="flex flex-col gap-2" aria-label="Company">
              <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                About Us
              </a>
              <a href="#portfolio" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Portfolio
              </a>
              <a href="#testimonials" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Testimonials
              </a>
              <a href="#faq" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                FAQ
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">(555) 234-5678</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">hello@veridian.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">
                  1240 Greenfield Drive, Suite 200
                  <br />
                  Greenwich, CT 06831
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            {'© 2026 Veridian Custom Landscapes. All rights reserved.'}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
