"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { fadeUp } from "@/lib/animations"
import { strategies } from "@/data/content"

export function Strategies() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-100px" })
  const d          = (s: number) => (reduce ? 0 : s)

  return (
    <section
      ref={sectionRef}
      id="strategies"
      style={{
        padding: "7rem 0",
        background: "#060D1A",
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
          8 National Strategies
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
          How the vision gets built.
        </motion.h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1px",
          background: "var(--dim)",
          borderRadius: 20,
          overflow: "hidden",
        }}>
          {strategies.map((strat, i) => (
            <motion.div
              key={strat.name}
              variants={fadeUp} initial="hidden"
              animate={inView ? "visible" : "hidden"} custom={d(0.1 + i * 0.07)}
              style={{
                position: "relative",
                background: "#060D1A",
                padding: "1.75rem 1.5rem",
                overflow: "hidden",
              }}
            >
              {/* Ghost number */}
              <span aria-hidden="true" style={{
                position: "absolute", top: "0.5rem", right: "0.75rem",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "3.5rem", fontWeight: 700, lineHeight: 1,
                color: "var(--gold)", opacity: 0.06, userSelect: "none",
                pointerEvents: "none",
              }}>
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "0.9rem", fontWeight: 700,
                color: "#fff", marginBottom: "0.6rem", lineHeight: 1.2,
              }}>
                {strat.name}
              </h3>

              <p style={{
                fontSize: "0.78rem", lineHeight: 1.6,
                color: "var(--muted)",
              }}>
                {strat.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
