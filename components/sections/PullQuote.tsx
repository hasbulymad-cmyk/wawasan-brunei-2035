"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"

export function PullQuote() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-100px" })
  const d          = (s: number) => (reduce ? 0 : s)

  const words = [
    "By", "2035,", "Brunei", "Darussalam", "will", "be,",
    "by", "the", "grace", "of", "Allah,", "a", "nation",
    "widely", "recognised", "for", "the", "accomplishments",
    "of", "its",
  ]
  const goldWords = [
    "well-educated", "and", "highly-skilled", "people,",
    "as", "reflected", "in", "their", "quality", "of", "life",
    "and", "a", "dynamic", "and", "sustainable", "economy.",
  ]

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "8rem 0",
        background: "linear-gradient(180deg, #060D1A 0%, #050A14 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative large quote mark */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: reduce ? 0 : 1.2, delay: d(0) }}
        style={{
          position: "absolute", top: "2rem", left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "var(--font-syne), sans-serif",
          fontSize: "clamp(8rem, 20vw, 18rem)",
          lineHeight: 1, color: "rgba(255,209,0,0.03)",
          userSelect: "none", pointerEvents: "none",
          fontWeight: 700,
        }}
      >
        "
      </motion.span>

      <div className="wrap" style={{ position: "relative" }}>

        {/* Attribution tag */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: reduce ? 0 : 0.7, ease: [0.16,1,0.3,1], delay: d(0) }}
          style={{
            display: "inline-block",
            fontSize: "0.58rem", fontWeight: 600,
            letterSpacing: "0.28em", textTransform: "uppercase",
            color: "var(--gold)", marginBottom: "2rem",
          }}
        >
          The Proclamation · 2008
        </motion.span>

        {/* Quote text — word-by-word stagger */}
        <p
          role="blockquote"
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(1.3rem, 3.5vw, 2.1rem)",
            fontWeight: 700, lineHeight: 1.45,
            maxWidth: 820, marginBottom: "2rem",
          }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: reduce ? 0 : 0.5,
                ease: [0.16,1,0.3,1],
                delay: d(0.05 + i * 0.04),
              }}
              style={{ display: "inline-block", marginRight: "0.3em", color: "#fff" }}
            >
              {word}
            </motion.span>
          ))}
          {goldWords.map((word, i) => (
            <motion.span
              key={`g${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: reduce ? 0 : 0.5,
                ease: [0.16,1,0.3,1],
                delay: d(0.05 + (words.length + i) * 0.04),
              }}
              style={{ display: "inline-block", marginRight: "0.3em", color: "var(--gold)" }}
            >
              {word}
            </motion.span>
          ))}
        </p>

        {/* Attribution */}
        <motion.cite
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, delay: d(0.9 + goldWords.length * 0.04) }}
          style={{
            display: "block", fontStyle: "normal",
            fontSize: "0.72rem", letterSpacing: "0.1em",
            textTransform: "uppercase", color: "var(--muted)",
          }}
        >
          — His Majesty Sultan Hassanal Bolkiah &nbsp;·&nbsp; Brunei Darussalam
        </motion.cite>

      </div>
    </section>
  )
}
