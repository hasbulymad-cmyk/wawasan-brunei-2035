"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { fadeUp, fadeIn } from "@/lib/animations"

const NAV_LINKS = [
  { label: "Hero",       href: "#hero"       },
  { label: "Mission",    href: "#mission"    },
  { label: "Progress",   href: "#progress"   },
  { label: "Timeline",   href: "#timeline"   },
  { label: "Pillars",    href: "#pillars"    },
  { label: "Strategies", href: "#strategies" },
  { label: "Numbers",    href: "#numbers"    },
  { label: "Sectors",    href: "#sectors"    },
  { label: "Closing",    href: "#closing"    },
]

const ARC_RADII = [90, 160, 230, 300, 370, 440]

export function Footer() {
  const reduce = useReducedMotion()
  const ref    = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const d      = (s: number) => (reduce ? 0 : s)

  return (
    <footer ref={ref} style={{ background: "#030712", position: "relative", overflow: "hidden" }}>

      {/* ── Graphic 1: Dot grid background ─────────────────── */}
      <svg aria-hidden="true" style={{
        position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none",
      }}>
        <defs>
          <pattern id="footer-dot-grid" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="rgba(255,209,0,1)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#footer-dot-grid)" opacity="0.035" />
      </svg>

      {/* ── Graphic 2: Radial compass (bottom-right) ───────── */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 480 420"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: reduce ? 0 : 1.8, ease: "easeOut", delay: d(0.1) }}
        style={{
          position: "absolute", right: 0, bottom: 0,
          width: "min(55%, 520px)", pointerEvents: "none",
        }}
      >
        <g stroke="rgba(255,209,0,0.13)" strokeWidth="0.7" fill="none">
          {/* Concentric arcs from bottom-right corner (480, 420) */}
          {ARC_RADII.map(r => (
            <path key={r} d={`M ${480} ${420 - r} A ${r} ${r} 0 0 0 ${480 - r} ${420}`} />
          ))}
          {/* Radial spokes */}
          <line x1="480" y1="420" x2="0"   y2="0"   />
          <line x1="480" y1="420" x2="130" y2="0"   />
          <line x1="480" y1="420" x2="280" y2="0"   />
          <line x1="480" y1="420" x2="0"   y2="120" />
          <line x1="480" y1="420" x2="0"   y2="280" />
        </g>
        {/* Corner dot */}
        <circle cx="480" cy="420" r="3" fill="rgba(255,209,0,0.35)" />
        {/* Arc tick marks */}
        {ARC_RADII.map(r => (
          <circle
            key={`tick-${r}`}
            cx={480 - r}
            cy={420}
            r="1.5"
            fill="rgba(255,209,0,0.25)"
          />
        ))}
      </motion.svg>

      {/* Ambient glow */}
      <div aria-hidden="true" style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", height: "55%",
        background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,209,0,0.065) 0%, transparent 100%)",
        pointerEvents: "none",
      }} />

      <div className="wrap" style={{ paddingTop: "5rem", paddingBottom: "3rem", position: "relative" }}>

        {/* Outlined year */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: reduce ? 0 : 1.1, ease: [0.16, 1, 0.3, 1], delay: d(0) }}
        >
          <span style={{
            display: "block",
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "clamp(5.5rem, 20vw, 15rem)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 0.85,
            WebkitTextStroke: "1px rgba(255,209,0,0.25)",
            color: "transparent",
            userSelect: "none",
            marginBottom: "1.5rem",
          }}>
            2035
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.div
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.18)}
          style={{ marginBottom: "4rem" }}
        >
          <p style={{
            fontSize: "clamp(0.9rem, 2vw, 1.05rem)",
            color: "var(--muted)", lineHeight: 1.7,
            maxWidth: 460,
          }}>
            Nine years left. A nation that moved from{" "}
            <span style={{ color: "rgba(255,209,0,0.7)", fontWeight: 500 }}>3% to 61%</span>
            {" "}non-oil exports in six.{" "}
            <span style={{ color: "rgba(255,209,0,0.7)", fontWeight: 500 }}>
              The next chapter accelerates.
            </span>
          </p>
        </motion.div>

        {/* Top divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: reduce ? 0 : 1, ease: [0.16,1,0.3,1], delay: d(0.28) }}
          style={{
            height: 1, marginBottom: "2.5rem",
            background: "linear-gradient(90deg, rgba(255,209,0,0.4), rgba(255,209,0,0.06) 50%, transparent)",
            transformOrigin: "left",
          }}
        />

        {/* Brand + nav */}
        <motion.div
          variants={fadeUp} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.38)}
          style={{
            display: "flex", flexWrap: "wrap",
            justifyContent: "space-between", alignItems: "flex-start",
            gap: "2.5rem", marginBottom: "2.5rem",
          }}
        >
          {/* ── Graphic 3: Brand with crescent + star emblem ── */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
              {/* Crescent moon + star SVG emblem */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                width="26" height="26"
                style={{ flexShrink: 0 }}
              >
                {/* Crescent */}
                <path
                  d="M14 4 A10 10 0 1 0 14 24 A7 7 0 1 1 14 4 Z"
                  fill="rgba(255,209,0,0.55)"
                />
                {/* 4-point star */}
                <path
                  d="M22 5 L22.6 6.8 L24.4 6.8 L23 7.9 L23.5 9.7 L22 8.6 L20.5 9.7 L21 7.9 L19.6 6.8 L21.4 6.8 Z"
                  fill="rgba(255,209,0,0.75)"
                />
              </svg>

              <span style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontSize: "1rem", fontWeight: 700,
                color: "#fff", letterSpacing: "-0.01em",
              }}>
                Wawasan Brunei <span style={{ color: "var(--gold)" }}>2035</span>
              </span>
            </div>
            <span style={{ fontSize: "0.68rem", color: "var(--muted)", lineHeight: 1.6, display: "block" }}>
              Proclaimed 2008 &nbsp;·&nbsp; Target 2035
            </span>
          </div>

          {/* Nav — 3-col grid, collapses to 2-col on mobile */}
          <nav aria-label="Footer navigation" className="footer-nav">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  fontSize: "0.7rem", color: "var(--muted)",
                  textDecoration: "none",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </motion.div>

        {/* Bottom divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, ease: [0.16,1,0.3,1], delay: d(0.48) }}
          style={{
            height: 1, marginBottom: "1.5rem",
            background: "rgba(255,255,255,0.05)",
            transformOrigin: "left",
          }}
        />

        {/* Copyright */}
        <motion.div
          variants={fadeIn} initial="hidden"
          animate={inView ? "visible" : "hidden"} custom={d(0.55)}
          style={{
            display: "flex", flexWrap: "wrap",
            justifyContent: "space-between", alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span style={{ fontSize: "0.62rem", color: "rgba(238,242,246,0.18)", letterSpacing: "0.04em" }}>
            © {new Date().getFullYear()} &nbsp;·&nbsp; By the grace of Allah, a nation transformed.
          </span>
          <span style={{
            fontSize: "0.58rem", letterSpacing: "0.16em", textTransform: "uppercase",
            color: "rgba(255,209,0,0.22)",
          }}>
            Brunei Darussalam
          </span>
        </motion.div>

      </div>
    </footer>
  )
}
