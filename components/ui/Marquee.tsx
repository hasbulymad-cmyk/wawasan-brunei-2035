"use client"

import { useReducedMotion } from "framer-motion"
import { motion } from "framer-motion"

const ITEMS = [
  "3% → 61% Non-Oil Exports",
  "72% Intact Rainforest",
  "Top 10 GDP per Capita · Target",
  "18 Years Since Proclamation",
  "9 Years Remaining",
  "12 National Outcome Measures",
  "8 National Strategies",
  "5 Priority Sectors",
  "56.6% GDP from Non-Oil Sectors",
  "Wawasan Brunei 2035",
]

const SEP = (
  <span aria-hidden="true" style={{
    display: "inline-block",
    width: 4, height: 4,
    borderRadius: "50%",
    background: "rgba(255,209,0,0.4)",
    margin: "0 2rem",
    verticalAlign: "middle",
    flexShrink: 0,
  }} />
)

const DOUBLED = [...ITEMS, ...ITEMS]

export function Marquee() {
  const reduce = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      style={{
        overflow: "hidden",
        borderTop:    "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        background: "rgba(255,209,0,0.02)",
        padding: "1rem 0",
      }}
    >
      <motion.div
        animate={reduce ? {} : { x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        style={{ display: "flex", alignItems: "center", whiteSpace: "nowrap", width: "max-content" }}
      >
        {DOUBLED.map((item, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.65rem",
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}>
              {item}
            </span>
            {SEP}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
