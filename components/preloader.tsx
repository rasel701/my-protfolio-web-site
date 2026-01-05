"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true)
  const [showWelcome, setShowWelcome] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Show name animation for 2.5 seconds
    const nameTimer = setTimeout(() => {
      setShowWelcome(true)
    }, 2500)

    // Hide entire preloader after 4.5 seconds
    const exitTimer = setTimeout(() => {
      setIsLoading(false)
      if (typeof document !== "undefined") {
        document.body.style.overflow = "auto"
      }
    }, 4500)

    // Prevent scrolling during preloader
    if (typeof document !== "undefined") {
      document.body.style.overflow = "hidden"
    }

    return () => {
      clearTimeout(nameTimer)
      clearTimeout(exitTimer)
      if (typeof document !== "undefined") {
        document.body.style.overflow = "auto"
      }
    }
  }, [])

  if (!mounted) {
    return null
  }

  const nameVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  }

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateX: -90,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
  }

  const glitchVariants = {
    initial: { x: 0, y: 0 },
    glitch: {
      x: [0, -2, 2, -2, 2, 0],
      y: [0, 2, -2, 2, -2, 0],
      transition: {
        duration: 0.4,
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay: 0.8,
      },
    },
  }

  const welcomeVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 200,
      },
    },
    exit: {
      opacity: 0,
      y: -30,
      scale: 1.1,
      transition: { duration: 0.6, ease: "easeInOut" },
    },
  }

  const name = "RASEL"

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="absolute -top-1/2 -left-1/2 h-[200%] w-[200%] bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5"
            />
          </div>

          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `linear-gradient(currentColor 1px, transparent 1px),
                               linear-gradient(90deg, currentColor 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />

          {/* Content */}
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              {!showWelcome ? (
                <motion.div
                  key="name"
                  variants={nameVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex items-center justify-center space-x-2"
                  style={{ perspective: "1000px" }}
                >
                  {name.split("").map((letter, index) => (
                    <motion.div key={index} variants={letterVariants} className="relative">
                      {/* Main letter with gradient */}
                      <motion.span
                        variants={glitchVariants}
                        initial="initial"
                        animate="glitch"
                        className="relative inline-block text-7xl sm:text-8xl md:text-9xl font-black bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent"
                        style={{
                          textShadow: "0 0 30px rgba(94, 234, 212, 0.3)",
                        }}
                      >
                        {letter}
                      </motion.span>

                      {/* Glitch layers */}
                      <motion.span
                        variants={glitchVariants}
                        initial="initial"
                        animate="glitch"
                        className="absolute top-0 left-0 text-7xl sm:text-8xl md:text-9xl font-black opacity-70 bg-gradient-to-br from-accent to-primary bg-clip-text text-transparent"
                        style={{
                          clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)",
                        }}
                      >
                        {letter}
                      </motion.span>

                      {/* Shimmer effect */}
                      <motion.div
                        animate={{
                          x: ["-200%", "200%"],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear",
                          delay: index * 0.2,
                        }}
                        className="absolute inset-0 w-[50%] bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        style={{
                          filter: "blur(8px)",
                        }}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="welcome"
                  variants={welcomeVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="text-center space-y-4"
                >
                  <motion.h2 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
                    Hello, I'm Rasel!
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-xl sm:text-2xl text-muted-foreground"
                  >
                    Welcome to my Portfolio
                  </motion.p>

                  {/* Animated dots */}
                  <motion.div className="flex justify-center space-x-2 pt-4">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: i * 0.2,
                        }}
                        className="h-2 w-2 rounded-full bg-primary"
                      />
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom loading bar */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 4.5, ease: "linear" }}
            style={{ transformOrigin: "left" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
