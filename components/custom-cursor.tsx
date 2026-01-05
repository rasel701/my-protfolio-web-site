"use client"

import { useEffect, useState } from "react"

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [followerPosition, setFollowerPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const updateFollower = () => {
      setFollowerPosition((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.1,
        y: prev.y + (position.y - prev.y) * 0.1,
      }))
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.getAttribute("role") === "button" ||
        target.closest("button") ||
        target.closest("a")
      ) {
        setIsHovering(true)
        document.body.classList.add("cursor-hover")
      } else {
        setIsHovering(false)
        document.body.classList.remove("cursor-hover")
      }
    }

    window.addEventListener("mousemove", updateCursor)
    window.addEventListener("mouseover", handleMouseOver)

    const followerInterval = setInterval(updateFollower, 16)

    return () => {
      window.removeEventListener("mousemove", updateCursor)
      window.removeEventListener("mouseover", handleMouseOver)
      clearInterval(followerInterval)
      document.body.classList.remove("cursor-hover")
    }
  }, [position])

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="custom-cursor-follower"
        style={{
          left: `${followerPosition.x}px`,
          top: `${followerPosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />
    </>
  )
}
