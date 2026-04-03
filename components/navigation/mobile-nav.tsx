"use client"

import { Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

interface MobileNavProps {
  open: boolean
  onClose: () => void
  onOpenModal: () => void
}

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
]

export function MobileNav({ open, onClose, onOpenModal }: MobileNavProps) {
  const handleLinkClick = () => {
    onClose()
  }

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="left" className="w-72 border-border bg-background p-0">
        <SheetHeader className="border-b border-border p-6">
          <SheetTitle className="flex items-center gap-2 text-foreground">
            <Leaf className="h-5 w-5 text-primary" />
            Veridian
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              className="rounded-lg px-4 py-3 text-sm text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto p-4">
          <Button
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
            onClick={() => {
              onClose()
              onOpenModal()
            }}
          >
            Get a Free Quote
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
