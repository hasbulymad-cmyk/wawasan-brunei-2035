"use client"

import { useRef, useState } from "react"
import { motion, useInView, useReducedMotion, AnimatePresence } from "framer-motion"
import { fadeUp } from "@/lib/animations"
import { sectors } from "@/data/content"

export function Sectors() {
  const reduce     = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView     = useInView(sectionRef, { once: true, margin: "-100px" })
  const d          = (s: number) => (reduce ? 0 : s)
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section
      ref={sectionRef}
      id="sectors"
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
          Priority Sectors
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
          Where investment flows.
        </motion.h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--dim)", borderRadius: 20, overflow: "hidden" }}>
          {sectors.map((sector, i) => {
            const isOpen = open === sector.num
            return (
              <motion.div
                key={sector.num}
                variants={fadeUp} initial="hidden"
                animate={inView ? "visible" : "hidden"} custom={d(0.12 + i * 0.08)}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : sector.num)}
                  aria-expanded={isOpen}
                  aria-controls={`sector-panel-${sector.num}`}
                  style={{
                    width: "100%", display: "flex", alignItems: "center",
                    gap: "1.25rem", padding: "1.4rem 1.5rem",
                    background: isOpen ? "rgba(255,209,0,0.04)" : "#060D1A",
                    border: "none", cursor: "pointer",
                    textAlign: "left", transition: "background 0.25s ease",
                    fontFamily: "inherit", fontSize: "inherit",
                  }}
                >
                  <span style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.68rem", fontWeight: 600,
                    color: "var(--gold)", opacity: 0.6, minWidth: "2rem",
                    letterSpacing: "0.08em",
                  }}>
                    {sector.num}
                  </span>

                  <span style={{
                    flex: 1,
                    fontFamily: "var(--font-syne), sans-serif",
                    fontSize: "1rem", fontWeight: 700,
                    color: isOpen ? "var(--gold)" : "#fff",
                    transition: "color 0.25s ease",
                  }}>
                    {sector.name}
                  </span>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.25, ease: [0.16,1,0.3,1] }}
                    style={{
                      display: "inline-block",
                      fontSize: "1.2rem", color: "var(--gold)",
                      lineHeight: 1, userSelect: "none",
                    }}
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.4, ease: [0.16,1,0.3,1] }}
                      id={`sector-panel-${sector.num}`}
                      style={{ overflow: "hidden", background: "rgba(255,209,0,0.02)" }}
                    >
                      <p style={{
                        padding: "0 1.5rem 1.4rem calc(1.5rem + 2rem + 1.25rem)",
                        fontSize: "0.82rem", lineHeight: 1.7,
                        color: "var(--muted)",
                      }}>
                        {sector.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
