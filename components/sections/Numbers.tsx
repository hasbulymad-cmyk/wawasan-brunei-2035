"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { fadeUp, fadeIn } from "@/lib/animations"
import { CountUp } from "@/components/ui/CountUp"
import { stats } from "@/data/content"

export function Numbers() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-100px" })
  const d          = (s: number) => (reduce ? 0 : s)

  return (
    <section
      ref={sectionRef}
      id="numbers"
      style={{
        padding: "7rem 0",
        background: "linear-gradient(180deg, #060D1A 0%, #050A14 100%)",
        position: "relative",
      }}
    >
      <div className="wrap">

        <motion.span
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0)}
          style={{
            display: "inline-block", fontSize: "0.58rem", fontWeight: 600,
            letterSpacing: "0.28em", textTransform: "uppercase",
            color: "var(--gold)", marginBottom: "1rem",
          }}
        >
          The Numbers
        </motion.span>

        <motion.h2
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.1)}
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(1.3rem, 4vw, 1.9rem)", fontWeight: 700,
            marginBottom: "3rem", lineHeight: 1.2, color: "#fff",
          }}
        >
          Progress you can measure.
        </motion.h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.5rem",
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeIn} initial="hidden"
              animate={inView ? "visible" : "hidden"} custom={d(0.15 + i * 0.1)}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,209,0,0.12)",
                borderRadius: 20,
                padding: "2rem 1.75rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Subtle glow */}
              <div aria-hidden="true" style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 1,
                background: "linear-gradient(90deg, transparent, rgba(255,209,0,0.3), transparent)",
              }} />

              <div style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "clamp(1.8rem, 5vw, 2.6rem)",
                fontWeight: 500, color: "var(--gold)",
                lineHeight: 1, marginBottom: "0.75rem",
              }}>
                {stat.countTo !== undefined && inView
                  ? <CountUp to={stat.countTo} suffix={stat.suffix ?? ""} decimals={stat.dec ?? 0} duration={1800} />
                  : stat.val
                }
              </div>

              <p style={{
                fontSize: "0.75rem", lineHeight: 1.6,
                color: "var(--muted)",
              }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
