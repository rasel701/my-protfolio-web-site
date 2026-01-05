"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Code2, Heart, Coffee, Zap } from "lucide-react"
import gsap from "gsap"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const parallaxX1 = useTransform(scrollYProgress, [0, 1], [-200, 200])
  const parallaxX2 = useTransform(scrollYProgress, [0, 1], [200, -200])

  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable and scalable code",
      color: "from-teal-400 to-cyan-400",
    },
    {
      icon: Zap,
      title: "Fast Performance",
      description: "Optimizing for speed and efficiency",
      color: "from-yellow-400 to-orange-400",
    },
    {
      icon: Heart,
      title: "User-Centric",
      description: "Creating delightful user experiences",
      color: "from-pink-400 to-rose-400",
    },
    {
      icon: Coffee,
      title: "Problem Solver",
      description: "Tackling complex challenges creatively",
      color: "from-purple-400 to-indigo-400",
    },
  ]

  useEffect(() => {
    cardRefs.current.forEach((card, index) => {
      if (!card) return

      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = ((y - centerY) / centerY) * -10
        const rotateY = ((x - centerX) / centerX) * 10

        gsap.to(card, {
          rotateX,
          rotateY,
          transformPerspective: 1000,
          duration: 0.3,
          ease: "power2.out",
        })

        // Update mouse position for glow effect
        setMousePosition({ x: e.clientX, y: e.clientY })
      }

      const handleMouseLeave = () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.5,
          ease: "power2.out",
        })
      }

      card.addEventListener("mousemove", handleMouseMove)
      card.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        card.removeEventListener("mousemove", handleMouseMove)
        card.removeEventListener("mouseleave", handleMouseLeave)
      }
    })
  }, [isInView])

  return (
    <section id="about" ref={ref} className="py-20 relative overflow-hidden">
      <motion.div
        className="absolute top-1/4 left-0 w-full pointer-events-none select-none z-0 overflow-hidden"
        style={{ x: parallaxX1, opacity: 0.03 }}
      >
        <div className="text-[150px] md:text-[200px] lg:text-[280px] font-bold whitespace-nowrap text-foreground leading-none">
          DEVELOPER
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-1/4 left-0 w-full pointer-events-none select-none z-0 overflow-hidden"
        style={{ x: parallaxX2, opacity: 0.03 }}
      >
        <div className="text-[150px] md:text-[200px] lg:text-[280px] font-bold whitespace-nowrap text-foreground leading-none">
          CREATIVE
        </div>
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(94, 234, 212, 0.3) 0%, rgba(56, 189, 248, 0.2) 50%, transparent 100%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-balance drop-shadow-lg bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent"
            >
              About Me
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-muted-foreground max-w-2xl mx-auto text-lg"
            >
              Get to know more about who I am and what I do
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div style={{ opacity }} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-6 text-muted-foreground leading-relaxed text-base md:text-lg"
              >
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="leading-7"
                >
                  Hello! I'm{" "}
                  <span className="font-semibold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                    Rasel
                  </span>
                  , a passionate{" "}
                  <span className="font-semibold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                    Frontend Developer
                  </span>{" "}
                  with a keen eye for creating elegant solutions to complex problems. My journey in web development
                  began several years ago, and I've been hooked ever since.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="leading-7"
                >
                  I specialize in building responsive, accessible, and performant web applications using modern
                  technologies like{" "}
                  <span className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    React
                  </span>
                  ,{" "}
                  <span className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Next.js
                  </span>
                  , and{" "}
                  <span className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    TypeScript
                  </span>
                  . I believe in writing clean, maintainable code that not only works but is also a joy to work with.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="leading-7"
                >
                  When I'm not coding, you can find me exploring new technologies, contributing to open source projects,
                  reading tech blogs, or enjoying a good cup of coffee while sketching out new ideas.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1.0, duration: 0.6 }}
                  className="leading-7"
                >
                  I'm always excited to collaborate on interesting projects and connect with fellow developers. Let's
                  build something amazing together!
                </motion.p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  ref={(el) => {
                    cardRefs.current[index] = el
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                  className="relative group perspective-1000"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Mouse-following colorful glow */}
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                    style={{
                      background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(94, 234, 212, 0.4), transparent 50%)`,
                    }}
                  />

                  <div className="relative p-6 space-y-3 bg-card/50 backdrop-blur-md border border-border/50 rounded-xl group-hover:border-primary/50 transition-all duration-300 shadow-lg">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <item.icon className="text-white" size={28} />
                    </div>
                    <h3 className="font-semibold text-lg bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-6">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
