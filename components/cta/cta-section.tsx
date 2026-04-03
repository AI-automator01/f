"use client"

import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface CtaSectionProps {
  onOpenModal: () => void
}

export function CtaSection({ onOpenModal }: CtaSectionProps) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`glass flex flex-col items-center gap-8 rounded-2xl p-12 text-center sm:p-16 ${
            isVisible ? "animate-fade-in-up opacity-0" : "opacity-0"
          }`}
        >
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Ready to Begin?
          </span>
          <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your Dream Landscape Is One Conversation Away
          </h2>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            Schedule your complimentary consultation with our principal designers. No obligation, no pressure -- just a genuine conversation about what is possible for your estate.
          </p>
          <Button
            size="lg"
            onClick={onOpenModal}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 text-base cursor-pointer"
          >
            Get Started Today
          </Button>
        </div>
      </div>
    </section>
  )
}
