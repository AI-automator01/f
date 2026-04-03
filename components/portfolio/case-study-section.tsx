"use client"

import { useState, useRef, useCallback } from "react"
import Image from "next/image"
import { AlertCircle, CheckCircle2, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

type Category = "All" | "Hardscaping" | "Garden Design" | "Lighting"

interface CaseStudy {
  id: number
  title: string
  category: Category
  before: string
  after: string
  problem: string
  solution: string
  result: string
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "The Whitfield Estate Revival",
    category: "Hardscaping",
    before: "/images/case-study-1-before.jpg",
    after: "/images/case-study-1-after.jpg",
    problem: "Sloped backyard with severe drainage issues and unusable terrain",
    solution: "Tiered retaining walls with integrated drainage and living terraces",
    result: "40% increase in usable outdoor space, $280K property value added",
  },
  {
    id: 2,
    title: "The Chen Waterfront Oasis",
    category: "Garden Design",
    before: "/images/case-study-2-before.jpg",
    after: "/images/case-study-2-after.jpg",
    problem: "Barren waterfront lot with no privacy or visual interest",
    solution: "Japanese meditation garden with koi pond and bamboo screening",
    result: "Complete privacy achieved, featured in Architectural Digest",
  },
  {
    id: 3,
    title: "Morrison Ridgefield Transformation",
    category: "Lighting",
    before: "/images/case-study-3-before.jpg",
    after: "/images/case-study-3-after.jpg",
    problem: "Dark, unwelcoming estate with zero outdoor usability after sunset",
    solution: "Full architectural LED system with smart controls and zoning",
    result: "60% increase in outdoor entertaining hours, 35% energy savings",
  },
]

const categories: Category[] = ["All", "Hardscaping", "Garden Design", "Lighting"]

function BeforeAfterSlider({ before, after, title }: { before: string; after: string; title: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [sliderPos, setSliderPos] = useState(50)
  const isDragging = useRef(false)

  const updateSlider = useCallback((clientX: number) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = clientX - rect.left
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(pct)
  }, [])

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      isDragging.current = true
      ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
      updateSlider(e.clientX)
    },
    [updateSlider]
  )

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current) return
      updateSlider(e.clientX)
    },
    [updateSlider]
  )

  const handlePointerUp = useCallback(() => {
    isDragging.current = false
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full cursor-col-resize overflow-hidden rounded-lg select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      role="slider"
      aria-label={`Before and after comparison for ${title}`}
      aria-valuenow={Math.round(sliderPos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
    >
      {/* After (full) */}
      <Image src={after} alt={`${title} - after transformation`} fill className="object-cover" />

      {/* Before (clipped) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <Image src={before} alt={`${title} - before transformation`} fill className="object-cover" />
      </div>

      {/* Slider line */}
      <div
        className="absolute top-0 bottom-0 z-10 w-0.5 bg-foreground"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground bg-background/80 text-xs font-bold text-foreground backdrop-blur-sm">
          {"<>"}
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 z-10 rounded-md bg-background/70 px-2 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
        Before
      </span>
      <span className="absolute top-3 right-3 z-10 rounded-md bg-primary/80 px-2 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
        After
      </span>
    </div>
  )
}

function CaseStudyCard({ study, index, isVisible }: { study: CaseStudy; index: number; isVisible: boolean }) {
  return (
    <div
      className={`glass overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        isVisible ? "animate-fade-in-up opacity-0" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <BeforeAfterSlider before={study.before} after={study.after} title={study.title} />

      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">{study.title}</h3>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {study.category}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <p className="text-sm leading-relaxed text-muted-foreground">{study.problem}</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            <p className="text-sm leading-relaxed text-muted-foreground">{study.solution}</p>
          </div>
          <div className="flex items-start gap-2">
            <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="text-sm font-medium leading-relaxed text-foreground">{study.result}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function CaseStudySection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All")
  const { ref, isVisible } = useScrollAnimation()

  const filteredStudies =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter((s) => s.category === activeCategory)

  return (
    <section id="portfolio" className="py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            Our Work
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Transformations That Speak for Themselves
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Drag the slider to reveal the dramatic before-and-after of each project. Every transformation tells a story of vision, craftsmanship, and measurable results.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-border text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Case Study Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((study, i) => (
            <CaseStudyCard key={study.id} study={study} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
