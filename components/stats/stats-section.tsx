"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const stats = [
  { value: "142+", label: "Estates Transformed" },
  { value: "$4.2M", label: "Avg. Property Value Added" },
  { value: "15+", label: "Years of Excellence" },
  { value: "4.9", label: "Star Client Rating" },
]

export function StatsSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-20 sm:py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center gap-2 text-center ${
                  isVisible ? "animate-fade-in-up opacity-0" : "opacity-0"
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
                  {stat.value}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
