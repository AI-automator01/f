"use client"

import Image from "next/image"
import { Star } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const testimonials = [
  {
    name: "Catherine Whitfield",
    title: "Estate Owner, Greenwich",
    avatar: "/images/avatar-1.jpg",
    quote:
      "Veridian didn't just redesign our backyard; they reimagined our entire relationship with our outdoor space. The tiered gardens are breathtaking, and the craftsmanship is beyond anything we imagined.",
    rating: 5,
  },
  {
    name: "Robert Chen",
    title: "Property Developer, Westport",
    avatar: "/images/avatar-2.jpg",
    quote:
      "I've worked with dozens of landscapers over 30 years, and no one comes close to Veridian. Their attention to detail, project management, and creative vision are simply unmatched in the industry.",
    rating: 5,
  },
  {
    name: "The Morrison Family",
    title: "Homeowners, Ridgefield",
    avatar: "/images/avatar-3.jpg",
    quote:
      "The lighting transformation was like magic. Our home looks like a completely different property at night now. Friends and neighbors constantly ask who designed it. Worth every penny.",
    rating: 5,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-primary text-primary" : "text-muted-foreground"
          }`}
        />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Client Voices
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Trusted by Distinguished Homeowners
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Our clients are our greatest advocates. Here is what they have to say about working with Veridian.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.name}
              className={`glass glass-hover flex flex-col gap-6 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                isVisible ? "animate-fade-in-up opacity-0" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <StarRating rating={testimonial.rating} />

              <blockquote className="flex-1 text-sm italic leading-relaxed text-muted-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
