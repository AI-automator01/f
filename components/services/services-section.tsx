"use client"

import { Hammer, Flower2, Lightbulb, Wrench, Droplets, Fence } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface ServicesSectionProps {
  onOpenModal: () => void
}

const services = [
  {
    icon: Hammer,
    title: "Custom Hardscaping",
    description:
      "From artisan stone patios to tiered retaining walls, we engineer structures that marry form with function using the finest natural materials.",
  },
  {
    icon: Flower2,
    title: "Garden Design",
    description:
      "We compose living tapestries of rare botanicals, ornamental trees, and seasonal blooms that evolve beautifully through every season.",
  },
  {
    icon: Lightbulb,
    title: "Architectural Lighting",
    description:
      "Precision LED systems that sculpt your landscape after dark, enhancing safety, ambiance, and property value with smart automation.",
  },
  {
    icon: Droplets,
    title: "Water Features",
    description:
      "Custom fountains, reflection pools, and cascading waterfalls that add soothing movement and timeless elegance to your grounds.",
  },
  {
    icon: Fence,
    title: "Privacy Screening",
    description:
      "Strategic plantings and architectural elements that create serene, secluded environments without sacrificing views or natural light.",
  },
  {
    icon: Wrench,
    title: "Estate Maintenance",
    description:
      "Comprehensive year-round care by certified horticulturists who preserve the beauty and health of your investment.",
  },
]

export function ServicesSection({ onOpenModal }: ServicesSectionProps) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="services" className="py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            What We Do
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Crafted Services for Exceptional Estates
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Each service is delivered with an uncompromising commitment to quality, sustainability, and your complete satisfaction.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`glass glass-hover flex flex-col gap-4 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                isVisible ? "animate-fade-in-up opacity-0" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <service.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={onOpenModal}
                className="mt-2 w-fit text-primary hover:text-primary hover:bg-primary/10 cursor-pointer"
              >
                Learn More
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
