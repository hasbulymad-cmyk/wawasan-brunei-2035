"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { fadeUp, fadeIn } from "@/lib/animations"

export function Closing() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-80px" })
  const d          = (s: number) => (reduce ? 0 : s)

  return (
    <section
      ref={sectionRef}
      id="closing"
      style={{
        padding: "9rem 0 10rem",
        background: "linear-gradient(180deg, #050A14 0%, #030712 100%)",
        position: "relative",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Giant "9" backdrop — wrapper div handles centering, motion.span owns only scale+opacity */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
      }}>
        <motion.span
          initial={{ scale: 0.7, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 0.04 } : { scale: 0.7, opacity: 0 }}
          transition={{ duration: reduce ? 0 : 1.4, ease: [0.16, 1, 0.3, 1], delay: d(0) }}
          style={{
            display: "block",
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(9rem, 40vw, 36rem)",
            fontWeight: 700, lineHeight: 1,
            color: "var(--gold)",
            userSelect: "none",
            letterSpacing: "-0.05em",
          }}
        >
          9
        </motion.span>
      </div>

      <div className="wrap" style={{ position: "relative" }}>

        <motion.span
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.2)}
          style={{
            display: "inline-block", fontSize: "0.58rem", fontWeight: 600,
            letterSpacing: "0.28em", textTransform: "uppercase",
            color: "var(--gold)", marginBottom: "1.5rem",
          }}
        >
          The Countdown
        </motion.span>

        <motion.h2
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.3)}
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(2rem, 6vw, 3.5rem)", fontWeight: 700,
            lineHeight: 1.1, color: "#fff",
            maxWidth: "16ch", margin: "0 auto 1.5rem",
          }}
        >
          9 years to prove it.
        </motion.h2>

        <motion.p
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.42)}
          style={{
            fontSize: "clamp(0.85rem, 2vw, 1rem)",
            lineHeight: 1.75, color: "var(--muted)",
            maxWidth: 560, margin: "0 auto 3rem",
          }}
        >
          From 3% to 61% non-oil exports in six years. The infrastructure is built. The framework is in place. The next nine years are about execution — and the world is watching.
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: reduce ? 0 : 1, ease: [0.16,1,0.3,1], delay: d(0.55) }}
          style={{
            width: 60, height: 1, margin: "0 auto 3rem",
            background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
            transformOrigin: "center",
          }}
        />

        <motion.p
          variants={fadeIn} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.65)}
          style={{
            fontSize: "0.68rem", letterSpacing: "0.18em",
            textTransform: "uppercase", color: "rgba(238,242,246,0.3)",
          }}
        >
          Wawasan Brunei 2035 &nbsp;·&nbsp; Proclaimed 2008 &nbsp;·&nbsp; Target 2035
        </motion.p>

      </div>
    </section>
  )
}
