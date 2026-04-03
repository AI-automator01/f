"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const faqs = [
  {
    question: "What areas do you serve?",
    answer:
      "We primarily serve the tri-state area including Connecticut, New York, and New Jersey. Our focus is on estate-level properties in communities such as Greenwich, Westport, Ridgefield, Bedford, and the Hamptons. For exceptional projects, we do travel nationally.",
  },
  {
    question: "How long does a typical project take from design to completion?",
    answer:
      "Timelines vary based on project scope. A comprehensive design phase typically takes 3-6 weeks, with construction spanning 2-6 months depending on complexity. We provide detailed timelines during the initial consultation and keep you informed at every milestone.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "Our projects typically range from $75,000 for focused enhancements to $500,000+ for full estate transformations. We provide transparent, itemized proposals after the initial site assessment. A design retainer is required to begin the creative process.",
  },
  {
    question: "Do you offer maintenance services after project completion?",
    answer:
      "Yes, we offer comprehensive year-round estate maintenance programs. Our certified horticulturists provide seasonal care, plant health monitoring, irrigation management, and lighting system maintenance to protect your investment long-term.",
  },
  {
    question: "What makes Veridian different from other landscaping companies?",
    answer:
      "Veridian specializes exclusively in luxury estate landscapes. Unlike general contractors, we combine architectural design expertise with horticultural science. Every project is led by a principal designer, and we use only premium materials sourced from trusted suppliers worldwide.",
  },
  {
    question: "Can you work with our existing architect or designer?",
    answer:
      "Absolutely. We frequently collaborate with architects, interior designers, and builders to ensure the landscape seamlessly extends the vision of your home. We also work independently if you prefer a single point of contact for the entire outdoor project.",
  },
  {
    question: "Do you handle permits and HOA approvals?",
    answer:
      "Yes, we manage the entire permitting process including municipal applications, HOA design review submissions, and environmental compliance. Our team is well-versed in local regulations across all the communities we serve.",
  },
  {
    question: "What happens during the initial consultation?",
    answer:
      "The complimentary initial consultation is a 60-90 minute on-site visit where we assess your property, discuss your vision and lifestyle needs, review design possibilities, and outline a preliminary scope and budget range. There is no obligation to proceed.",
  },
]

export function FaqSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Common Questions
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Everything you need to know about working with Veridian. Can&apos;t find what you&apos;re looking for? Contact us directly.
          </p>
        </div>

        <div
          className={`mt-12 ${
            isVisible ? "animate-fade-in-up opacity-0" : "opacity-0"
          }`}
        >
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass overflow-hidden border-0 px-6"
              >
                <AccordionTrigger className="text-sm font-medium text-foreground hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
