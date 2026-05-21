"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { fadeUp, fadeIn } from "@/lib/animations"
import { pillars } from "@/data/content"

export function Pillars() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-100px" })
  const d          = (s: number) => (reduce ? 0 : s)

  return (
    <section
      ref={sectionRef}
      id="pillars"
      style={{
        padding: "7rem 0",
        background: "linear-gradient(180deg, #050A14 0%, #060D1A 100%)",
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
          Three Pillars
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
          The vision rests on three pillars.
        </motion.h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}>
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.num}
              variants={fadeUp} initial="hidden"
              animate={inView ? "visible" : "hidden"} custom={d(0.15 + i * 0.12)}
              whileHover={{ y: -6, backgroundColor: "rgba(255,255,255,0.04)" }}
              style={{
                position: "relative",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20,
                padding: "2rem 1.75rem",
                cursor: "default",
                transition: "background 0.3s ease",
                overflow: "hidden",
              }}
            >
              {/* Ghost number */}
              <span aria-hidden="true" style={{
                position: "absolute", top: "-0.5rem", right: "1rem",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "6rem", fontWeight: 700, lineHeight: 1,
                color: pillar.color, opacity: 0.06, userSelect: "none",
                pointerEvents: "none",
              }}>
                {pillar.num}
              </span>

              {/* Accent bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: reduce ? 0 : 0.6, ease: [0.16,1,0.3,1], delay: d(0.2 + i * 0.12) }}
                style={{
                  width: 36, height: 3, borderRadius: 99,
                  background: pillar.color,
                  marginBottom: "1.25rem",
                  transformOrigin: "left",
                }}
              />

              <p style={{
                fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.15em",
                textTransform: "uppercase", color: pillar.color,
                marginBottom: "0.5rem",
              }}>
                {pillar.malay}
              </p>

              <h3 style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "1.05rem", fontWeight: 700, color: "#fff",
                lineHeight: 1.25, marginBottom: "0.9rem",
              }}>
                {pillar.name}
              </h3>

              <p style={{
                fontSize: "0.8rem", lineHeight: 1.65,
                color: "var(--muted)", marginBottom: "1.25rem",
              }}>
                {pillar.body}
              </p>

              <span style={{
                display: "inline-block",
                fontSize: "0.62rem", fontWeight: 600,
                letterSpacing: "0.08em", textTransform: "uppercase",
                color: pillar.color, padding: "0.3rem 0.75rem",
                border: `1px solid ${pillar.color}40`,
                borderRadius: 99,
              }}>
                {pillar.target}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
