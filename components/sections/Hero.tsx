"use client"


import { motion, useReducedMotion, Variants, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion"
import { SplitText }    from "@/components/ui/SplitText"
import { ScrambleText } from "@/components/ui/ScrambleText"
import { drawLine, fadeIn, fadeUp, wordStagger } from "@/lib/animations"

const SUBTITLE_PHRASES = [
  "Educated People",
  "Quality of Life",
  "Dynamic Economy",
]

export function Hero() {
  const reduce = useReducedMotion()
  const delay  = (seconds: number) => (reduce ? 0 : seconds)

  /* Mouse-tracking spotlight */
  const rawX    = useMotionValue(0.5)
  const rawY    = useMotionValue(0.48)
  const springX = useSpring(rawX, { stiffness: 50, damping: 18 })
  const springY = useSpring(rawY, { stiffness: 50, damping: 18 })
  const gradX   = useTransform(springX, v => `${(v * 100).toFixed(2)}%`)
  const gradY   = useTransform(springY, v => `${(v * 100).toFixed(2)}%`)
  const bgGlow  = useMotionTemplate`radial-gradient(ellipse 70% 60% at ${gradX} ${gradY}, rgba(255,209,0,0.11), transparent 65%)`

  const subtitleContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: delay(1.7),
      },
    },
  }

  return (
    <section
      id="hero"
      onMouseMove={(e) => {
        if (reduce) return
        const rect = e.currentTarget.getBoundingClientRect()
        rawX.set((e.clientX - rect.left) / rect.width)
        rawY.set((e.clientY - rect.top) / rect.height)
      }}
      style={{
        minHeight: "100dvh",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "6rem 1.5rem 8rem",
        position: "relative", overflow: "clip",
        background: "transparent",
      }}
    >
      {/* Video loop background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
        <video
          src="/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="hero-video"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Vignette — light edge darkening only, lets video breathe */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1,
        background: "linear-gradient(to bottom, rgba(3,7,18,0.45) 0%, rgba(3,7,18,0.1) 35%, rgba(3,7,18,0.1) 65%, rgba(3,7,18,0.6) 100%)",
      }} />

      {/* Background glow — tracks mouse via spring */}
      <motion.div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: bgGlow, zIndex: 2,
      }} />

      {/* Grain */}
      <motion.div
        variants={fadeIn} initial="hidden" animate="visible" custom={delay(0)}
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          opacity: 0.035, zIndex: 3,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat", backgroundSize: "128px 128px",
        }}
      />

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 4,
        width: "100%", maxWidth: 860,
        display: "flex", flexDirection: "column", alignItems: "flex-start",
      }}>

        {/* Eyebrow */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={delay(0.4)}
          className="hero-eyebrow"
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: "0.58rem", fontWeight: 600,
            letterSpacing: "0.28em", textTransform: "uppercase",
            color: "#FFD100",
            border: "1px solid rgba(255,209,0,0.25)",
            borderRadius: 99, padding: "0.3rem 0.9rem",
            marginBottom: "2rem",
          }}
        >
          NEGARA BRUNEI DARUSSALAM &nbsp;·&nbsp; NATIONAL VISION
        </motion.div>

        {/* Title */}
        <h1
          data-cursor-expand
          style={{
            margin: 0, lineHeight: 0.88,
            fontFamily: "var(--font-syne), sans-serif",
            fontWeight: 800, letterSpacing: "0.06em",
          }}
        >
          <span style={{ display: "block", fontSize: "clamp(3.5rem, 9vw, 7.5rem)", color: "#fff", whiteSpace: "nowrap" }}>
            <SplitText text="WAWASAN" delay={delay(0.7)} charDelay={delay(0.035)} />
          </span>

          <span style={{ display: "block", position: "relative", fontSize: "clamp(3.5rem, 9vw, 7.5rem)", whiteSpace: "nowrap" }}>
            <SplitText text="BRUNEI" delay={delay(0.9)} charDelay={delay(0.04)} />
            <motion.span
              aria-hidden="true"
              variants={fadeIn} initial="hidden" animate="visible" custom={delay(1.5)}
              style={{
                position: "absolute", inset: 0,
                fontFamily: "inherit", fontWeight: 800,
                fontSize: "inherit", letterSpacing: "inherit",
                background: "linear-gradient(120deg,#FFD100 0%,#FFF5A0 45%,#FFB800 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              BRUNEI
            </motion.span>
          </span>

          <span style={{ display: "block", fontSize: "clamp(3.5rem, 9vw, 7.5rem)", color: "rgba(255,255,255,0.45)", whiteSpace: "nowrap" }}>
            <SplitText text="2035" delay={delay(1.1)} charDelay={delay(0.06)} />
          </span>
        </h1>

        {/* Divider */}
        <motion.div
          variants={drawLine} initial="hidden" animate="visible" custom={delay(1.4)}
          style={{
            height: 1, width: "100%", marginTop: "2rem",
            background: "rgba(255,209,0,0.2)", transformOrigin: "left",
          }}
        />

        {/* Subtitle */}
        <motion.div
          variants={subtitleContainer} initial="hidden" animate="visible"
          style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}
        >
          {SUBTITLE_PHRASES.map((phrase, i) => (
            <motion.span
              key={phrase} variants={wordStagger}
              style={{
                fontSize: "clamp(0.8rem, 1.8vw, 1rem)",
                fontWeight: 300, letterSpacing: "0.12em",
                color: "rgba(238,242,246,0.5)",
              }}
            >
              {phrase}
              {i < SUBTITLE_PHRASES.length - 1 && (
                <span style={{ margin: "0 0.5rem", color: "rgba(255,209,0,0.3)" }}>·</span>
              )}
            </motion.span>
          ))}
        </motion.div>

        {/* 9 Years */}
        <motion.div
          variants={fadeIn} initial="hidden" animate="visible" custom={delay(2.2)}
          style={{
            marginTop: "3rem", alignSelf: "center",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.72rem", fontWeight: 500,
            letterSpacing: "0.3em", textTransform: "uppercase",
            color: "rgba(238,242,246,0.28)",
          }}
        >
          <ScrambleText value="9 YEARS REMAINING" duration={1000} />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        variants={fadeIn} initial="hidden" animate="visible" custom={delay(2.4)}
        style={{
          position: "absolute", bottom: "2.5rem",
          left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          zIndex: 4,
        }}
      >
        <motion.div
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 1, height: 44, background: "linear-gradient(to bottom, #FFD100, transparent)" }}
        />
        <span style={{
          fontSize: "0.52rem", letterSpacing: "0.3em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.2)",
        }}>
          explore
        </span>
      </motion.div>
    </section>
  )
}
