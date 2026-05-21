"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { clipUp } from "@/lib/animations"

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  charDelay?: number
  once?: boolean
}

export function SplitText({
  text,
  className,
  delay = 0,
  charDelay = 0.03,
  once = true,
}: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once, margin: "-80px" })

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            display: "inline-block",
            overflow: "hidden",
            whiteSpace: char === " " ? "pre" : undefined,
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            variants={clipUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={delay + i * charDelay}
          >
            {char === " " ? " " : char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
