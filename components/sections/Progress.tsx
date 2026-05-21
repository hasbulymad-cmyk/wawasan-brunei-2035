"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { fadeUp, fadeIn } from "@/lib/animations"
import { CountUp } from "@/components/ui/CountUp"

const STATS = [
  { n: 18, label: "Years since\nlaunch (2008)" },
  { n: 9,  label: "Years left to\nreach 2035" },
  { n: 3,  label: "Core aspirations\ndriving the vision" },
]

export function Progress() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-100px" })
  const d          = (s: number) => (reduce ? 0 : s)

  return (
    <section
      ref={sectionRef}
      id="progress"
      style={{ padding: "7rem 0", background: "#060D1A", position: "relative" }}
    >
      <div className="wrap">

        {/* Tag */}
        <motion.span
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0)}
          style={{
            display: "inline-block", fontSize: "0.58rem", fontWeight: 600,
            letterSpacing: "0.28em", textTransform: "uppercase",
            color: "var(--gold)", marginBottom: "2rem",
          }}
        >
          Where We Stand
        </motion.span>

        {/* Progress labels */}
        <motion.div
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.1)}
          className="progress-labels"
        >
          <span>Launched · 2008</span>
          <span style={{ color: "var(--gold)", fontWeight: 600 }}>▶ We are here · 2026</span>
          <span>Target · 2035</span>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          variants={fadeIn} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.2)}
          style={{
            height: 5, background: "var(--dim)",
            borderRadius: 99, overflow: "hidden", marginBottom: "0.65rem",
          }}
        >
          <motion.div
            initial={{ width: "0%" }}
            animate={inView ? { width: "66.7%" } : { width: "0%" }}
            transition={{ duration: reduce ? 0 : 1.8, ease: [0.4, 0, 0.2, 1], delay: d(0.3) }}
            style={{
              height: "100%", borderRadius: 99,
              background: "linear-gradient(90deg, #B88A00, var(--gold), #FFF5A0)",
              position: "relative",
            }}
          >
            <span style={{
              position: "absolute", right: -1, top: -1, bottom: -1,
              width: 6, background: "#fff", borderRadius: 99,
              boxShadow: "0 0 8px rgba(255,209,0,0.8)",
            }} />
          </motion.div>
        </motion.div>

        {/* Caption */}
        <motion.p
          variants={fadeIn} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.4)}
          style={{ textAlign: "center", fontSize: "0.68rem", color: "var(--muted)", marginBottom: "2.5rem" }}
        >
          <strong style={{ color: "var(--gold)" }}>18 years</strong> completed &nbsp;·&nbsp;{" "}
          <strong style={{ color: "var(--gold)" }}>9 years</strong> remaining &nbsp;·&nbsp; 67% of the journey
        </motion.p>

        {/* Stat grid */}
        <motion.div
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.5)}
          className="stat-grid"
        >
          {STATS.map((s) => (
            <div key={s.n} style={{ background: "#060F1A", padding: "1.5rem 0.75rem", textAlign: "center" }}>
              <span style={{
                display: "block",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "clamp(1.3rem, 4.5vw, 1.9rem)",
                fontWeight: 500, color: "var(--gold)", lineHeight: 1, marginBottom: "0.5rem",
              }}>
                {inView ? <CountUp to={s.n} duration={1600} /> : "0"}
              </span>
              <span style={{
                fontSize: "0.62rem", color: "var(--muted)",
                textTransform: "uppercase", letterSpacing: "0.07em",
                lineHeight: 1.5, whiteSpace: "pre-line",
              }}>
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
