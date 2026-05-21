"use client"

import { useEffect, useState, useRef } from "react"
import { useInView } from "framer-motion"

const CHARS = "0123456789ABCDEFX?#@!"

interface ScrambleTextProps {
  value: string
  duration?: number
  className?: string
}

export function ScrambleText({ value, duration = 1200, className }: ScrambleTextProps) {
  const ref     = useRef<HTMLSpanElement>(null)
  const inView  = useInView(ref, { once: true, margin: "-60px" })
  const [display, setDisplay] = useState(value)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true

    const totalFrames = Math.floor(duration / 40)
    let frame = 0

    const tick = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const locked   = Math.floor(progress * value.length)

      setDisplay(
        value.split("").map((char, i) => {
          if (i < locked) return char
          if (char === " ") return " "
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        }).join("")
      )

      if (frame >= totalFrames) {
        setDisplay(value)
        clearInterval(tick)
      }
    }, 40)

    return () => clearInterval(tick)
  }, [inView, value, duration])

  return (
    <span ref={ref} className={className} aria-label={value}>
      {display}
    </span>
  )
}
