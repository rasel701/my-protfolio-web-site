"use client"

import { motion, useInView, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { useScrollDirection } from "@/hooks/use-scroll-direction"
import {
  Code2,
  Palette,
  Database,
  Server,
  GitBranch,
  Boxes,
  Braces,
  FileCode2,
  Layers,
  Terminal,
  Cloud,
  FigmaIcon,
  Container,
} from "lucide-react"

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const scrollDirection = useScrollDirection()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  // Smooth spring animation for spotlight
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothMouseX = useSpring(mouseX, { damping: 20, stiffness: 100 })
  const smoothMouseY = useSpring(mouseY, { damping: 20, stiffness: 100 })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const parallaxX1 = useTransform(scrollYProgress, [0, 1], [-300, 300])
  const parallaxX2 = useTransform(scrollYProgress, [0, 1], [300, -300])
  const parallaxX3 = useTransform(scrollYProgress, [0, 1], [-200, 200])

  const skillIcons: Record<string, any> = {
    React: Code2,
    "Next.js": Layers,
    TypeScript: FileCode2,
    "Tailwind CSS": Palette,
    JavaScript: Braces,
    "Node.js": Server,
    Express: Terminal,
    MongoDB: Database,
    PostgreSQL: Database,
    "REST APIs": Server,
    "Git & GitHub": GitBranch,
    "VS Code": FileCode2,
    Figma: FigmaIcon,
    Vercel: Cloud,
    Docker: Container,
  }

  const skills = [
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 88 },
    { name: "Tailwind CSS", level: 92 },
    { name: "JavaScript", level: 90 },
    { name: "Node.js", level: 80 },
    { name: "Express", level: 75 },
    { name: "MongoDB", level: 70 },
    { name: "PostgreSQL", level: 72 },
    { name: "REST APIs", level: 85 },
    { name: "Git & GitHub", level: 88 },
    { name: "VS Code", level: 92 },
    { name: "Figma", level: 75 },
    { name: "Vercel", level: 85 },
    { name: "Docker", level: 65 },
  ]

  // Track mouse movement for spotlight effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = ref.current ? (ref.current as HTMLElement).getBoundingClientRect() : null
      if (rect) {
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        setMousePosition({ x, y })
        mouseX.set(x)
        mouseY.set(y)
      }
    }

    const element = ref.current as HTMLElement | null
    if (element) {
      element.addEventListener("mousemove", handleMouseMove)
      return () => element.removeEventListener("mousemove", handleMouseMove)
    }
  }, [mouseX, mouseY])

  // Magnetic effect calculation
  const calculateMagneticOffset = (cardRef: HTMLDivElement | null, index: number): { x: number; y: number } => {
    if (!cardRef || hoveredIndex !== index) return { x: 0, y: 0 }

    const rect = cardRef.getBoundingClientRect()
    const cardCenterX = rect.left + rect.width / 2
    const cardCenterY = rect.top + rect.height / 2
    const containerRect = ref.current ? (ref.current as HTMLElement).getBoundingClientRect() : null

    if (!containerRect) return { x: 0, y: 0 }

    const mouseXRelative = mousePosition.x + containerRect.left
    const mouseYRelative = mousePosition.y + containerRect.top

    const distanceX = mouseXRelative - cardCenterX
    const distanceY = mouseYRelative - cardCenterY
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY)

    // Magnetic strength (adjust for stronger/weaker effect)
    const magneticRadius = 150
    const maxOffset = 20

    if (distance < magneticRadius) {
      const strength = 1 - distance / magneticRadius
      return {
        x: (distanceX / distance) * maxOffset * strength,
        y: (distanceY / distance) * maxOffset * strength,
      }
    }

    return { x: 0, y: 0 }
  }

  return (
    <section id="skills" ref={ref} className="py-20 relative overflow-hidden">
      <motion.div
        className="absolute top-[10%] left-0 w-full pointer-events-none select-none z-0 overflow-hidden"
        style={{ x: parallaxX1, opacity: 0.025 }}
      >
        <div className="text-[120px] md:text-[180px] lg:text-[250px] font-bold whitespace-nowrap text-foreground leading-none">
          REACT • NEXT.JS • TYPESCRIPT
        </div>
      </motion.div>

      <motion.div
        className="absolute top-[40%] left-0 w-full pointer-events-none select-none z-0 overflow-hidden"
        style={{ x: parallaxX2, opacity: 0.025 }}
      >
        <div className="text-[120px] md:text-[180px] lg:text-[250px] font-bold whitespace-nowrap text-foreground leading-none">
          FRONTEND • UI/UX • DESIGN
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-[10%] left-0 w-full pointer-events-none select-none z-0 overflow-hidden"
        style={{ x: parallaxX3, opacity: 0.025 }}
      >
        <div className="text-[120px] md:text-[180px] lg:text-[250px] font-bold whitespace-nowrap text-foreground leading-none">
          NODE • MONGODB • API
        </div>
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        className="absolute pointer-events-none z-10"
        style={{
          left: smoothMouseX,
          top: smoothMouseY,
          width: 500,
          height: 500,
          x: "-50%",
          y: "-50%",
          background: "radial-gradient(circle, rgba(94, 234, 212, 0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-balance"
            >
              Skills & Technologies
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Technologies and tools I work with to bring ideas to life
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 relative"
          >
            {skills.map((skill, index) => {
              const Icon = skillIcons[skill.name] || Boxes

              return (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  Icon={Icon}
                  index={index}
                  isInView={isInView}
                  scrollDirection={scrollDirection}
                />
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function SkillCard({
  skill,
  Icon,
  index,
  isInView,
  scrollDirection,
}: {
  skill: { name: string; level: number }
  Icon: any
  index: number
  isInView: boolean
  scrollDirection: "up" | "down" | "none"
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const variants = {
    hidden: {
      opacity: 0,
      y: scrollDirection === "down" ? 60 : -40,
      scale: scrollDirection === "down" ? 0.9 : 1.05,
      rotateX: scrollDirection === "down" ? 20 : -10,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <motion.div
      ref={cardRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      whileHover={{ scale: 1.08, y: -8, rotateY: 5, rotateX: 5 }}
      whileTap={{ scale: 0.98 }}
      className="group relative cursor-pointer"
      style={{ transformStyle: "preserve-3d" }}
    >
      <motion.div
        whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="relative h-full backdrop-blur-md bg-card/60 border-2 border-border/50 rounded-2xl p-6 shadow-lg transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        <div className="relative flex flex-col items-center gap-4 z-10">
          <motion.div
            whileHover={{ rotate: 360, scale: 1.2 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-300"
          >
            <Icon className="w-10 h-10 text-primary" />
          </motion.div>

          <h3 className="text-sm font-semibold text-center">{skill.name}</h3>

          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: `${skill.level}%` } : {}}
              transition={{ duration: 1, delay: index * 0.05 + 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary to-accent relative"
            >
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </motion.div>
          </div>

          <motion.span
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.05 + 0.7, type: "spring" }}
            className="text-xs font-bold text-primary"
          >
            {skill.level}%
          </motion.span>
        </div>
      </motion.div>
    </motion.div>
  )
}
