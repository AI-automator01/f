"use client"

import { useState } from "react"
import { CheckCircle2, Leaf, ArrowLeft, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

const serviceOptions = [
  "Custom Hardscaping",
  "Garden Design",
  "Architectural Lighting",
  "Water Features",
  "Privacy Screening",
  "Estate Maintenance",
  "Full Estate Transformation",
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const newErrors: Record<string, string> = {}

    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string

    if (!name?.trim()) newErrors.name = "Name is required"
    if (!email?.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Please enter a valid email"
    if (!phone?.trim()) newErrors.phone = "Phone is required"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">Veridian</span>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Left - Info */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-primary">
                Contact Us
              </span>
              <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Let&apos;s Discuss Your Vision
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Whether you have a specific project in mind or are exploring possibilities, our team is here to help bring your outdoor vision to life.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="glass flex items-center gap-4 p-4">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">(555) 234-5678</p>
                  <p className="text-xs text-muted-foreground">Mon-Fri, 8am-6pm EST</p>
                </div>
              </div>
              <div className="glass flex items-center gap-4 p-4">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">hello@veridian.com</p>
                  <p className="text-xs text-muted-foreground">We respond within 24 hours</p>
                </div>
              </div>
              <div className="glass flex items-center gap-4 p-4">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">1240 Greenfield Drive, Suite 200</p>
                  <p className="text-xs text-muted-foreground">Greenwich, CT 06831</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="glass p-8 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20">
                  <CheckCircle2 className="h-8 w-8 text-secondary" />
                </div>
                <h2 className="text-xl font-bold text-foreground">Thank You!</h2>
                <p className="max-w-sm text-sm text-muted-foreground">
                  Your inquiry has been received. A member of our design team will contact you within 24 hours.
                </p>
                <Link href="/">
                  <Button className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer">
                    Return Home
                  </Button>
                </Link>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-foreground">Request a Consultation</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Fill out the form below and we&apos;ll be in touch.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                      Full Name
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      placeholder="John Whitfield"
                      className="border-border bg-muted text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/30"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                        Email
                      </label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        className="border-border bg-muted text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/30"
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-phone" className="text-sm font-medium text-foreground">
                        Phone
                      </label>
                      <Input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder="(555) 234-5678"
                        className="border-border bg-muted text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/30"
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-service" className="text-sm font-medium text-foreground">
                      Service Interested In
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      className="h-9 w-full rounded-md border border-border bg-muted px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
                    >
                      <option value="">Select a service...</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                      Tell Us About Your Project
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Describe your vision, property details, or any questions..."
                      className="w-full resize-none rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
                  >
                    Send Inquiry
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
