"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Twitter, Heart } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, href: "https://github.com/rasel701", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/developer-rasel-mia/", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/rasel", label: "Twitter" },
  ]

  return (
    <footer className="border-t border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex gap-6">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white transition-all"
                aria-label={social.label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>

          <div className="text-center space-y-2">
            <p className="text-sm text-white/70 flex items-center justify-center gap-2">
              Built with <Heart size={16} className="text-red-400" /> by Rasel
            </p>
            <p className="text-sm text-white/70">© {currentYear} Rasel. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
