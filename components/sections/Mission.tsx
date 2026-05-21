"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView, useReducedMotion } from "framer-motion"
import { SplitLines, CLIP_DURATION } from "@/components/ui/SplitLines"
import { fadeUp, fadeIn, drawDown } from "@/lib/animations"
import { missionQuote } from "@/data/content"

const BASE_DELAY  = 0.5
const LINE_DELAY  = 0.1
const BORDER_DUR  = 1.2
const ATTR_BUFFER = 0.2

const lastLineEnd  = BASE_DELAY + (missionQuote.length - 1) * LINE_DELAY + CLIP_DURATION
const BORDER_DELAY = lastLineEnd
const ATTR_DELAY   = BORDER_DELAY + BORDER_DUR + ATTR_BUFFER

export function Mission() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-120px" })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const glowY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -20])

  const d = (s: number) => (reduce ? 0 : s)

  return (
    <section
      ref={sectionRef}
      id="mission"
      style={{
        padding: "10rem 0",
        background: "linear-gradient(180deg, var(--bg) 0%, #060D1A 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`@supports (overflow: clip) { #mission { overflow: clip; } }`}</style>

      {/* Parallax glow */}
      <motion.div style={{
        position: "absolute", inset: 0, pointerEvents: "none", y: glowY,
        background: "radial-gradient(ellipse 50% 40% at 50% 60%, rgba(255,209,0,0.06), transparent 70%)",
      }} />

      {/* Grain */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.025,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: "128px 128px",
      }} />

      <div className="wrap" style={{ position: "relative", zIndex: 1 }}>

        {/* Tag */}
        <motion.span
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0)}
          style={{
            display: "inline-block",
            fontSize: "0.58rem", fontWeight: 600,
            letterSpacing: "0.28em", textTransform: "uppercase",
            color: "var(--gold)", marginBottom: "2.5rem",
          }}
        >
          The Official Vision
        </motion.span>

        {/* Blockquote */}
        <blockquote className="mission-blockquote" style={{ position: "relative", paddingLeft: "1.75rem" }}>

          {/* Left border */}
          <motion.div
            variants={drawDown} initial="hidden"
            animate={inView ? "visible" : "hidden"} custom={d(BORDER_DELAY)}
            style={{
              position: "absolute", left: 0, top: "0.4em", bottom: "0.4em",
              width: 2,
              background: "linear-gradient(to bottom, #FFD100, rgba(255,209,0,0.1))",
              borderRadius: 2, transformOrigin: "top",
            }}
          />

          {/* Quote mark */}
          <motion.span
            aria-hidden="true"
            variants={fadeIn} initial="hidden"
            animate={inView ? "visible" : "hidden"} custom={d(0.2)}
            style={{
              display: "block",
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(3.5rem, 7vw, 5.5rem)",
              color: "rgba(255,209,0,0.5)",
              lineHeight: 1, marginBottom: "0.25rem",
              userSelect: "none",
            }}
          >
            ❝
          </motion.span>

          {/* Quote body */}
          <p style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(0.85rem, 3.2vw, 1.6rem)",
            fontWeight: 400, lineHeight: 1.85,
            color: "var(--white)", marginBottom: "2rem",
          }}>
            <SplitLines
              lines={missionQuote}
              inView={inView}
              baseDelay={d(BASE_DELAY)}
              lineDelay={d(LINE_DELAY)}
            />
          </p>

        </blockquote>

        {/* Attribution */}
        <cite style={{ display: "block", paddingLeft: "1.75rem", fontStyle: "normal" }}>
          <motion.span
            variants={fadeUp} initial="hidden"
            animate={inView ? "visible" : "hidden"} custom={d(ATTR_DELAY)}
            style={{
              display: "block", fontSize: "0.78rem", fontWeight: 500,
              color: "var(--white)", letterSpacing: "0.04em", marginBottom: "0.2rem",
            }}
          >
            His Majesty Sultan Haji Hassanal Bolkiah Mu&apos;izzaddin Waddaulah
          </motion.span>
          <motion.span
            variants={fadeUp} initial="hidden"
            animate={inView ? "visible" : "hidden"} custom={d(ATTR_DELAY + 0.1)}
            style={{
              display: "block", fontSize: "0.68rem",
              color: "var(--muted)", letterSpacing: "0.04em", marginBottom: "0.2rem",
            }}
          >
            Sultan of Brunei Darussalam
          </motion.span>
          <motion.span
            variants={fadeUp} initial="hidden"
            animate={inView ? "visible" : "hidden"} custom={d(ATTR_DELAY + 0.2)}
            style={{
              display: "block",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.65rem",
              color: "rgba(238,242,246,0.28)", letterSpacing: "0.2em",
            }}
          >
            PROCLAIMED · 2008
          </motion.span>
        </cite>

      </div>
    </section>
  )
}
