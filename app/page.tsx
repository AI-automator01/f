"use client"

import { useState } from "react"
import { Header } from "@/components/navigation/header"
import { HeroSection } from "@/components/hero/hero-section"
import { ServicesSection } from "@/components/services/services-section"
import { StatsSection } from "@/components/stats/stats-section"
import { CaseStudySection } from "@/components/portfolio/case-study-section"
import { TestimonialsSection } from "@/components/testimonials/testimonials-section"
import { FaqSection } from "@/components/faq/faq-section"
import { CtaSection } from "@/components/cta/cta-section"
import { CtaModal } from "@/components/cta/cta-modal"
import { Footer } from "@/components/layout/footer"
import { BackToTop } from "@/components/layout/back-to-top"

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)

  const openModal = () => setModalOpen(true)
  const closeModal = () => setModalOpen(false)

  return (
    <>
      <Header onOpenModal={openModal} />

      <main>
        <HeroSection onOpenModal={openModal} />
        <ServicesSection onOpenModal={openModal} />
        <StatsSection />
        <CaseStudySection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection onOpenModal={openModal} />
      </main>

      <Footer />
      <BackToTop />
      <CtaModal open={modalOpen} onClose={closeModal} />
    </>
  )
}
