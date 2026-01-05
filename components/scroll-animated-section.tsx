"use client"

import { motion, useInView } from "framer-motion"
import { useRef, type ReactNode } from "react"
import { useScrollDirection } from "@/hooks/use-scroll-direction"

interface ScrollAnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function ScrollAnimatedSection({ children, className = "", delay = 0 }: ScrollAnimatedSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const scrollDirection = useScrollDirection()

  const variants = {
    hidden: {
      opacity: 0,
      y: scrollDirection === "down" ? 60 : -30,
      scale: scrollDirection === "down" ? 0.95 : 1,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  )
}
