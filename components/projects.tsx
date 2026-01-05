"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useScrollDirection } from "@/hooks/use-scroll-direction"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const scrollDirection = useScrollDirection()

  const projects = [
    {
      id: 1,
      name: "Habit Hero",
      description:
        "A smart habit-tracking web application with Firebase authentication, streak counter, 30-day progress tracking, and public habits sharing. Features reminders, daily completion tracking, and motivation system to help users build positive routines.",
      image: "/habit-tracker-hero.png",
      technologies: ["React", "MongoDB", "Node.js", "Express", "Firebase", "Tailwind CSS"],
      liveUrl: "https://dulcet-gecko-907bc8.netlify.app/",
      githubUrl: "https://github.com/rasel701/habit-tracker",
    },
    {
      id: 2,
      name: "BookCourier Service",
      description:
        "An online bookstore platform with interactive Leaflet maps showing delivery service centers, secure Stripe payments, book browsing, order management, and user reviews. Features admin dashboard and real-time data with React Query.",
      image: "/book-courier-hero.png",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe", "Leaflet", "React Query"],
      liveUrl: "https://voluble-mousse-d75057.netlify.app/",
      githubUrl: "https://github.com/rasel701/book-courier",
    },
    {
      id: 3,
      name: "Pets Care Winter",
      description:
        "A modern pet care services platform with Firebase authentication, protected routes, detailed service pages, and responsive design. Features pet care service cards, smooth animations with AOS and Swiper, and secure user account management.",
      image: "/pet-care-hero.png",
      technologies: ["React", "Firebase", "Tailwind CSS", "DaisyUI", "React Router", "Swiper"],
      liveUrl: "https://pets-care-rasel.netlify.app/",
      githubUrl: "https://github.com/rasel701/Pet-care-winter",
    },
  ]

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: scrollDirection === "down" ? 80 : -50,
      scale: scrollDirection === "down" ? 0.85 : 1.1,
      rotateX: scrollDirection === "down" ? 30 : -15,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
  }

  return (
    <section id="projects" ref={ref} className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A showcase of my recent work and personal projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                custom={index}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={cardVariants}
                whileHover={{ y: -12, scale: 1.02, transition: { duration: 0.3 } }}
                className="group"
                style={{ transformStyle: "preserve-3d" }}
              >
                <Card className="project-card overflow-hidden relative border-2 border-transparent hover:border-accent/50 transition-all duration-300">
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 project-card-border" />

                  <div className="relative z-10 bg-card/95 backdrop-blur-sm rounded-lg overflow-hidden">
                    <div className="relative overflow-hidden h-48">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300" />

                      <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-primary/90 backdrop-blur-sm rounded-full hover:bg-primary hover:scale-110 transition-all duration-200"
                        >
                          <ExternalLink size={20} className="text-primary-foreground" />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-card/90 backdrop-blur-sm rounded-full hover:bg-card hover:scale-110 transition-all duration-200"
                        >
                          <Github size={20} />
                        </a>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold group-hover:text-accent transition-colors duration-300 relative inline-block">
                          {project.name}
                          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20 hover:bg-primary/20 hover:scale-105 transition-all duration-200"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2.5 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      <Link href={`/projects/${project.id}`} className="block">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full gap-2 group/btn hover:bg-primary/10 hover:text-primary transition-all duration-300"
                        >
                          View Details
                          <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover/btn:translate-x-1"
                          />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
