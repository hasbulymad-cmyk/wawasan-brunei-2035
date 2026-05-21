"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

const HOLD = 1800
const EXIT = 700

export function Preloader() {
  const reduce   = useReducedMotion()
  const [show, setShow] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShow(false), reduce ? 0 : HOLD)
    return () => clearTimeout(t)
  }, [reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : EXIT / 1000, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: "fixed", inset: 0,
            background: "#030712",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            zIndex: 99999,
            gap: "1.5rem",
          }}
        >
          {/* Outlined year */}
          <motion.span
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1,    opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-syne), sans-serif",
              fontSize: "clamp(4rem, 18vw, 11rem)",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              WebkitTextStroke: "1px rgba(255,209,0,0.5)",
              color: "transparent",
              userSelect: "none",
            }}
          >
            2035
          </motion.span>

          {/* Loading bar */}
          <div style={{
            width: "clamp(80px, 20vw, 140px)",
            height: 1,
            background: "rgba(255,255,255,0.08)",
            borderRadius: 99,
            overflow: "hidden",
          }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduce ? 0 : HOLD / 1000 * 0.85, ease: "linear", delay: 0.1 }}
              style={{
                height: "100%",
                background: "linear-gradient(90deg, #B88A00, var(--gold))",
                transformOrigin: "left",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
