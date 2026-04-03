"use client"

import { useState, useEffect } from "react"
import { Menu, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MobileNav } from "./mobile-nav"

interface HeaderProps {
  onOpenModal: () => void
}

export function Header({ onOpenModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold tracking-tight text-foreground">
              Veridian
            </span>
          </a>

          <nav className="hidden items-center gap-8 sm:flex" aria-label="Main navigation">
            <a
              href="#services"
              className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              Portfolio
            </a>
            <a
              href="#testimonials"
              className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              Testimonials
            </a>
            <a
              href="#faq"
              className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              FAQ
            </a>
            <Button
              size="sm"
              onClick={onOpenModal}
              className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
            >
              Get a Quote
            </Button>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden text-foreground"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenModal={onOpenModal}
      />
    </>
  )
}
