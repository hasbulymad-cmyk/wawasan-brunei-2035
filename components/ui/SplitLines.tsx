"use client"

import { motion } from "framer-motion"
import { EASING } from "@/lib/animations"

export interface QuoteLine {
  text: string
  isGold?: boolean
}

export const CLIP_DURATION = 0.75

interface SplitLinesProps {
  lines: QuoteLine[]
  inView: boolean
  baseDelay?: number
  lineDelay?: number
  className?: string
}

export function SplitLines({
  lines,
  inView,
  baseDelay = 0.5,
  lineDelay = 0.1,
  className,
}: SplitLinesProps) {
  return (
    <span className={className}>
      {lines.map((line, i) => {
        const clipDelay  = baseDelay + i * lineDelay
        const colorDelay = clipDelay + CLIP_DURATION + 0.4

        return (
          <span
            key={`line-${i}-${line.text.slice(0, 8)}`}
            style={{ display: "block", overflow: "hidden", lineHeight: "inherit" }}
          >
            <motion.span
              style={{ display: "block" }}
              initial={{ y: "105%" }}
              animate={inView ? { y: "0%" } : { y: "105%" }}
              transition={{ duration: CLIP_DURATION, ease: EASING.smooth, delay: clipDelay }}
            >
              {line.isGold ? (
                <motion.em
                  style={{ fontStyle: "inherit" }}
                  initial={{ color: "#EEF2F6" }}
                  animate={{ color: inView ? "#FFD100" : "#EEF2F6" }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: colorDelay }}
                >
                  {line.text}
                </motion.em>
              ) : (
                line.text
              )}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
