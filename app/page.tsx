"use client"

import { useEffect, useRef } from "react"
import { useScroll, useTransform, motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Education from "@/components/education"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function HomePage() {
  const bgRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0.6, 0.5, 0.7, 0.9])
  const gradientIntensity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.6, 0.3])

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY
        bgRef.current.style.transform = `translateY(${scrollY * 0.4}px)`
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    console.log("[v0] HomePage mounted and rendering")
  }, [])

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden">
      <div
        ref={bgRef}
        className="fixed inset-0 -z-10 will-change-transform bg-slate-900"
        style={{
          backgroundImage: `url('/elegant-gradient-background.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "120vh",
        }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/50 to-slate-900/60"
          style={{ opacity: backgroundOpacity }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20"
          style={{ opacity: gradientIntensity }}
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <div className="backdrop-blur-sm bg-slate-900/20">
          <Hero />
          <About />
          <Skills />
          <Education />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </div>
    </div>
  )
}
