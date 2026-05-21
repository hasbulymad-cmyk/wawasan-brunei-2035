"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, useScroll, useTransform, useMotionTemplate, AnimatePresence, useReducedMotion } from "framer-motion"
import Link from "next/link"

const LINKS = [
  { label: "Vision",    href: "#mission"    },
  { label: "Pillars",   href: "#pillars"    },
  { label: "Strategy",  href: "#strategies" },
  { label: "Sectors",   href: "#sectors"    },
]

const ALL_SECTION_IDS = [
  "hero", "mission", "progress", "timeline",
  "pillars", "strategies", "numbers", "sectors", "closing",
]

export function Nav() {
  const reduce          = useReducedMotion()
  const { scrollY }     = useScroll()
  const opacity         = useTransform(scrollY, [0, 80], [0, 1])
  const blurPx          = useTransform(scrollY, [0, 80], [0, 24])
  const translateY      = useTransform(scrollY, [0, 80], [-12, 0])
  const backdropFilter  = useMotionTemplate`blur(${blurPx}px)`

  const [active,   setActive]   = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  /* ── Active section via IntersectionObserver ── */
  useEffect(() => {
    const observers: IntersectionObserver[] = []

    ALL_SECTION_IDS.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(obs => obs.disconnect())
  }, [])

  /* ── Close mobile menu on resize to desktop ── */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 640) setMenuOpen(false) }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  /* ── Lock body scroll when menu open ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const isLinkActive = (href: string) => href.slice(1) === active

  return (
    <>
      <motion.header style={{ opacity, y: translateY }} className="nav-root">
        <motion.div style={{ backdropFilter }} className="nav-inner">

          <Link href="/" className="nav-wordmark" data-cursor-expand onClick={closeMenu}>
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
            <span>Wawasan Brunei 2035</span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="nav-desktop">
            <ul className="nav-links" role="list">
              {LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    data-cursor-expand
                    className="nav-link"
                    style={{ color: isLinkActive(href) ? "var(--gold)" : undefined }}
                  >
                    {label}
                    {isLinkActive(href) && (
                      <motion.span
                        layoutId="nav-pip"
                        style={{
                          position: "absolute", bottom: 2, left: "50%",
                          transform: "translateX(-50%)",
                          width: 4, height: 4, borderRadius: "50%",
                          background: "var(--gold)",
                        }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="nav-hamburger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
          >
            <motion.svg
              width="18" height="14" viewBox="0 0 18 14" fill="none"
              aria-hidden="true"
            >
              <motion.line
                x1="0" y1="1" x2="18" y2="1"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                animate={menuOpen ? { rotate: 45, y: 6, x: 0 } : { rotate: 0, y: 0 }}
                style={{ originX: "50%", originY: "50%", transformBox: "fill-box" }}
              />
              <motion.line
                x1="0" y1="7" x2="18" y2="7"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              />
              <motion.line
                x1="0" y1="13" x2="18" y2="13"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                style={{ originX: "50%", originY: "50%", transformBox: "fill-box" }}
              />
            </motion.svg>
          </button>

        </motion.div>
      </motion.header>

      {/* ── Mobile full-screen menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
            style={{
              position: "fixed", inset: 0, zIndex: 90,
              background: "rgba(3,7,18,0.97)",
              backdropFilter: "blur(16px)",
              display: "flex", flexDirection: "column",
              justifyContent: "center",
              padding: "2rem 2rem 4rem",
            }}
          >
            <nav aria-label="Mobile navigation">
              <ul role="list" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                {[
                  { label: "Hero",       href: "#hero"       },
                  { label: "Vision",     href: "#mission"    },
                  { label: "Progress",   href: "#progress"   },
                  { label: "Timeline",   href: "#timeline"   },
                  { label: "Pillars",    href: "#pillars"    },
                  { label: "Strategy",   href: "#strategies" },
                  { label: "Numbers",    href: "#numbers"    },
                  { label: "Sectors",    href: "#sectors"    },
                  { label: "Closing",    href: "#closing"    },
                ].map(({ label, href }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduce ? 0 : 0.4, ease: [0.16,1,0.3,1], delay: reduce ? 0 : i * 0.045 }}
                  >
                    <a
                      href={href}
                      onClick={closeMenu}
                      style={{
                        display: "block",
                        fontFamily: "var(--font-syne), sans-serif",
                        fontSize: "clamp(1.6rem, 7vw, 2.4rem)",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        color: href.slice(1) === active ? "var(--gold)" : "rgba(238,242,246,0.55)",
                        textDecoration: "none",
                        padding: "0.5rem 0",
                        transition: "color 0.2s ease",
                        borderBottom: "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.55 }}
              style={{
                position: "absolute", bottom: "2.5rem", left: "2rem",
                fontSize: "0.62rem", letterSpacing: "0.14em",
                textTransform: "uppercase", color: "rgba(255,209,0,0.3)",
              }}
            >
              Wawasan Brunei 2035
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
