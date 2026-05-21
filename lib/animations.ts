import { Transition, Variants } from "framer-motion"

export const EASING = {
  expo:   [0.16, 1, 0.3, 1],
  smooth: [0.76, 0, 0.24, 1],
} as const

export const SPRING_TRANSITION = {
  type: "spring", stiffness: 150, damping: 15,
} satisfies Transition

export const clipUp: Variants = {
  hidden: { y: "105%" },
  visible: (delay: number = 0) => ({
    y: "0%",
    transition: { duration: 0.75, ease: EASING.smooth, delay },
  }),
}

export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 30 },
  visible: (delay: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease: EASING.expo, delay },
  }),
}

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut", delay },
  }),
}

export const drawLine: Variants = {
  hidden:  { scaleX: 0 },
  visible: (delay: number = 0) => ({
    scaleX: 1,
    transition: { duration: 0.7, ease: EASING.expo, delay },
  }),
}

export const drawDown: Variants = {
  hidden:  { scaleY: 0 },
  visible: (delay: number = 0) => ({
    scaleY: 1,
    transition: { duration: 1.2, ease: EASING.expo, delay },
  }),
}

export const wordStagger: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: EASING.expo },
  },
}
