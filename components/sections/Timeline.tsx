"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { fadeUp, fadeIn } from "@/lib/animations"
import { timelineItems } from "@/data/content"

export function Timeline() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-100px" })
  const d          = (s: number) => (reduce ? 0 : s)

  return (
    <section
      ref={sectionRef}
      id="timeline"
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
          Key Milestones
        </motion.span>

        <motion.h2
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.1)}
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(1.3rem, 4vw, 1.9rem)", fontWeight: 700,
            marginBottom: "2.5rem", lineHeight: 1.2, color: "#fff",
          }}
        >
          From vision to reality.
        </motion.h2>

        {/* Timeline list */}
        <div style={{ position: "relative", paddingLeft: "2rem" }}>

          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: reduce ? 0 : 2, ease: [0.16, 1, 0.3, 1], delay: d(0.2) }}
            style={{
              position: "absolute", left: "0.4rem", top: "0.4rem", bottom: "0.4rem",
              width: 1,
              background: "linear-gradient(to bottom, var(--gold), rgba(255,209,0,0.15))",
              transformOrigin: "top",
            }}
          />

          {timelineItems.map((item, i) => (
            <motion.div
              key={item.year}
              variants={fadeUp} initial="hidden"
              animate={inView ? "visible" : "hidden"} custom={d(0.3 + i * 0.1)}
              style={{
                position: "relative", paddingBottom: "2rem",
                paddingLeft: "0.75rem",
              }}
            >
              {/* Dot */}
              <motion.span
                animate={item.status === "now" && !reduce ? {
                  boxShadow: [
                    "0 0 16px rgba(255,209,0,0.7), 0 0 32px rgba(255,209,0,0.3)",
                    "0 0 24px rgba(255,209,0,1), 0 0 48px rgba(255,209,0,0.5)",
                    "0 0 16px rgba(255,209,0,0.7), 0 0 32px rgba(255,209,0,0.3)",
                  ],
                } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  left: item.status === "now" ? "-1.82rem" : "-1.64rem",
                  top: item.status === "now" ? "0.25rem" : "0.4rem",
                  width: item.status === "now" ? 12 : 8,
                  height: item.status === "now" ? 12 : 8,
                  borderRadius: "50%",
                  background: item.status === "future" ? "var(--dim)" : "var(--gold)",
                  border: item.status === "future"
                    ? "1px solid rgba(255,209,0,0.3)"
                    : "1px solid var(--gold)",
                  boxShadow: item.status === "done"
                    ? "0 0 8px rgba(255,209,0,0.5)"
                    : "none",
                  display: "block",
                }}
              />

              <span style={{
                display: "block",
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em",
                color: item.status === "future" ? "var(--muted)" : "var(--gold)",
                marginBottom: "0.2rem",
              }}>
                {item.year}
              </span>

              <span style={{
                display: "block",
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "1rem", fontWeight: 700,
                color: item.status === "future" ? "rgba(238,242,246,0.4)" : "#fff",
                lineHeight: 1.2, marginBottom: "0.3rem",
              }}>
                {item.title}
              </span>

              <p style={{
                fontSize: "0.8rem", lineHeight: 1.6,
                color: "var(--muted)", maxWidth: 520,
              }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
