"use client"

import Image from "next/image"
import { Sparkles, Shield, TreePine } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onOpenModal: () => void
}

const features = [
  {
    icon: Sparkles,
    title: "Bespoke Design",
    description: "Every project is a one-of-a-kind creation tailored to your estate's unique character.",
  },
  {
    icon: Shield,
    title: "Premium Materials",
    description: "We source the finest natural stone, rare botanicals, and artisan-crafted fixtures.",
  },
  {
    icon: TreePine,
    title: "Living Legacy",
    description: "Landscapes designed to appreciate in beauty and value over generations.",
  },
]

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-landscape.jpg"
          alt="Luxury estate landscape with manicured gardens at golden hour"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pt-32 pb-20 text-center sm:px-6 lg:px-8">
        <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wider text-primary uppercase">
          Award-Winning Landscape Design
        </span>

        <h1 className="max-w-4xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-7xl">
          Transform Your
          <br />
          <span className="text-primary">Outdoor Space</span>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          For over 15 years, Veridian has designed and built extraordinary landscapes for distinguished estates. We bring artistry, precision, and enduring value to every project.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            onClick={onOpenModal}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 text-base cursor-pointer"
          >
            Schedule a Consultation
          </Button>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="border-border text-foreground hover:bg-muted px-8 text-base"
          >
            <a href="#portfolio">View Our Work</a>
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="mt-20 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass glass-hover flex flex-col items-center gap-3 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <feature.icon className="h-6 w-6 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
