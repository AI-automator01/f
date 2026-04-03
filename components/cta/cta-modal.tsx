"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface CtaModalProps {
  open: boolean
  onClose: () => void
}

const serviceOptions = [
  "Custom Hardscaping",
  "Garden Design",
  "Architectural Lighting",
  "Water Features",
  "Privacy Screening",
  "Estate Maintenance",
  "Full Estate Transformation",
]

export function CtaModal({ open, onClose }: CtaModalProps) {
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

  const handleClose = () => {
    setSubmitted(false)
    setErrors({})
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="glass border-border bg-card sm:max-w-md">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20">
              <CheckCircle2 className="h-8 w-8 text-secondary" />
            </div>
            <DialogHeader>
              <DialogTitle className="text-foreground">Thank You!</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Your inquiry has been received. A member of our design team will contact you within 24 hours to schedule your complimentary consultation.
              </DialogDescription>
            </DialogHeader>
            <Button
              onClick={handleClose}
              className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
            >
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-foreground">Request a Consultation</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Tell us about your project and we&apos;ll get back to you within 24 hours.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-name" className="text-sm font-medium text-foreground">
                  Full Name
                </label>
                <Input
                  id="modal-name"
                  name="name"
                  placeholder="John Whitfield"
                  className="border-border bg-muted text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/30"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-email" className="text-sm font-medium text-foreground">
                  Email Address
                </label>
                <Input
                  id="modal-email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="border-border bg-muted text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/30"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-phone" className="text-sm font-medium text-foreground">
                  Phone Number
                </label>
                <Input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  placeholder="(555) 234-5678"
                  className="border-border bg-muted text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/30"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modal-service" className="text-sm font-medium text-foreground">
                  Service Interested In
                </label>
                <select
                  id="modal-service"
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

              <Button
                type="submit"
                className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
              >
                Send Inquiry
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
