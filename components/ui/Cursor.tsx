"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useState } from "react"

export function Cursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const [hovered, setHovered] = useState(false)

  const x = useSpring(mouseX, { stiffness: 150, damping: 15, mass: 0.1 })
  const y = useSpring(mouseY, { stiffness: 150, damping: 15, mass: 0.1 })

  useEffect(() => {
    const move  = (e: MouseEvent) => { mouseX.set(e.clientX); mouseY.set(e.clientY) }
    const enter = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-cursor-expand]")) setHovered(true)
    }
    const leave = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-cursor-expand]")) setHovered(false)
    }

    window.addEventListener("mousemove", move)
    document.addEventListener("mouseover", enter)
    document.addEventListener("mouseout",  leave)
    return () => {
      window.removeEventListener("mousemove", move)
      document.removeEventListener("mouseover", enter)
      document.removeEventListener("mouseout",  leave)
    }
  }, [mouseX, mouseY])

  return (
    <motion.div
      style={{
        borderRadius: "50%",
        position: "fixed",
        top: 0, left: 0,
        pointerEvents: "none",
        zIndex: 999,
        translateX: "-50%",
        translateY: "-50%",
        x, y,
      }}
      animate={{
        width:  hovered ? 40 : 8,
        height: hovered ? 40 : 8,
        backgroundColor: hovered ? "rgba(255,209,0,0.15)" : "rgba(255,209,0,0.9)",
        border: hovered ? "1px solid rgba(255,209,0,0.6)" : "1px solid transparent",
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    />
  )
}
