import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, ExternalLink, Github, CheckCircle2 } from "lucide-react"

// This would typically come from a database or API
const projectsData = [
  {
    id: 1,
    name: "Habit Hero",
    description:
      "A smart habit-tracking web application that helps you build positive daily routines and stay consistent.",
    fullDescription:
      "Habit Hero is a comprehensive habit-tracking platform that combines personal progress tracking with community engagement. Users can create and track daily habits, mark completions, and build streaks to stay motivated. The platform features a 30-day progress bar for visualizing consistency, custom reminders to stay on track, and a public habits page where users can explore what others are working on. Built with React frontend and Node.js backend, it provides secure authentication via Firebase and stores all data in MongoDB for reliable performance.",
    image: "/habit-tracker-hero.png",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Firebase Auth", "Tailwind CSS", "Toastify", "Axios"],
    liveUrl: "https://dulcet-gecko-907bc8.netlify.app/",
    githubUrl: "https://github.com/rasel701/habit-tracker",
    challenges: [
      "Implemented secure user authentication with Firebase and protected API routes",
      "Built streak counter algorithm to track consecutive daily completions",
      "Designed 30-day progress visualization with dynamic data updates",
      "Created reminder system with custom scheduling for each habit",
      "Optimized MongoDB queries for fast habit retrieval and updates",
    ],
    futureImprovements: [
      "Add push notifications for habit reminders",
      "Implement social features like following users and commenting",
      "Create detailed analytics and insights dashboard",
      "Add habit categories and tagging system",
      "Build mobile apps for iOS and Android",
    ],
  },
  {
    id: 2,
    name: "BookCourier Service",
    description:
      "An online platform for browsing, ordering, and purchasing books with interactive delivery center maps.",
    fullDescription:
      "BookCourier is a full-featured online bookstore that revolutionizes the book ordering experience with interactive maps and seamless user experience. The platform features an interactive Leaflet map displaying all delivery service centers with custom markers and popups, allowing users to find the nearest location. Users can browse books, add them to cart, make secure payments through Stripe integration, and track their orders. The application includes user authentication, wishlist functionality, book reviews and ratings system, and a comprehensive admin dashboard for managing books, orders, and users. Data is fetched dynamically using Axios with React Query for optimal caching and performance.",
    image: "/book-courier-hero.png",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Auth",
      "Stripe",
      "Leaflet",
      "React Query",
      "Tailwind CSS",
      "Axios",
    ],
    liveUrl: "https://voluble-mousse-d75057.netlify.app/",
    githubUrl: "https://github.com/rasel701/book-courier",
    challenges: [
      "Integrated interactive Leaflet maps with custom markers and real-time service center data",
      "Implemented secure Stripe payment processing with webhook integration",
      "Built comprehensive admin dashboard for managing books, orders, and user roles",
      "Created review system preventing duplicate reviews from same user",
      "Optimized React Query caching for smooth data fetching and updates",
    ],
    futureImprovements: [
      "Add advanced book search with filters by genre, author, and price",
      "Implement book recommendations based on user preferences",
      "Add multi-language support for international users",
      "Create book preview and reading sample features",
      "Integrate with third-party shipping APIs for real-time tracking",
    ],
  },
  {
    id: 3,
    name: "Pets Care Winter",
    description: "A modern pet care services platform connecting pet owners with quality care services.",
    fullDescription:
      "Pets Care Winter is a beautifully designed React application that provides a comprehensive platform for pet care services. The application features Firebase authentication for secure user login and registration, allowing users to explore various pet care services displayed in elegant card layouts. Each service has a detailed page with complete information, pricing, and booking options. The platform implements protected routes using React Router to ensure certain pages are accessible only to authenticated users. With smooth animations powered by AOS and Swiper, along with DaisyUI components, the interface is both visually appealing and highly responsive across all devices.",
    image: "/pet-care-hero.png",
    technologies: [
      "React",
      "Firebase Auth",
      "Tailwind CSS",
      "DaisyUI",
      "React Router",
      "Swiper",
      "AOS",
      "React Hot Toast",
      "React Icons",
    ],
    liveUrl: "https://pets-care-rasel.netlify.app/",
    githubUrl: "https://github.com/rasel701/Pet-care-winter",
    challenges: [
      "Implemented Firebase authentication with secure token verification",
      "Built protected route system ensuring only authenticated users access certain pages",
      "Created responsive card layouts that adapt beautifully across all screen sizes",
      "Integrated smooth animations with AOS and Swiper for enhanced user experience",
      "Designed intuitive navigation and user flow for service discovery",
    ],
    futureImprovements: [
      "Add booking system with calendar integration",
      "Implement real-time chat between pet owners and service providers",
      "Create user reviews and ratings for services",
      "Add payment integration for online booking",
      "Build service provider dashboard for managing appointments",
    ],
  },
]

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = projectsData.find((p) => p.id === Number.parseInt(id))

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Back Button */}
          <Link href="/#projects">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft size={16} />
              Back to Projects
            </Button>
          </Link>

          {/* Project Header */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">{project.name}</h1>
            <p className="text-xl text-muted-foreground">{project.description}</p>
          </div>

          {/* Project Image */}
          <div className="rounded-lg overflow-hidden border border-border">
            <img src={project.image || "/placeholder.svg"} alt={project.name} className="w-full h-auto" />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={18} className="mr-2" />
                View Live Project
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={18} className="mr-2" />
                View Source Code
              </a>
            </Button>
          </div>

          {/* Technologies */}
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </Card>

          {/* Full Description */}
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">About the Project</h2>
            <p className="text-muted-foreground leading-relaxed">{project.fullDescription}</p>
          </Card>

          {/* Challenges */}
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Key Challenges</h2>
            <ul className="space-y-3">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="flex gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                  <span className="text-muted-foreground">{challenge}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Future Improvements */}
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Future Improvements</h2>
            <ul className="space-y-3">
              {project.futureImprovements.map((improvement, index) => (
                <li key={index} className="flex gap-3">
                  <CheckCircle2 className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-muted-foreground">{improvement}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
