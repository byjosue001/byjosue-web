"use client"

import { useEffect, useState } from "react"

export function BreathingOrb() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const orbOffset = scrollY * 0.1

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.03]"
        style={{
          transform: `translate(-50%, ${-orbOffset}px)`,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(150,150,150,0.3) 40%, transparent 70%)",
          animation: "breathe 8s ease-in-out infinite",
        }}
      />

      <div
        className="absolute left-1/2 top-1/3 h-[800px] w-[800px] -translate-x-1/2 rounded-full opacity-[0.02]"
        style={{
          transform: `translate(-50%, ${-orbOffset * 0.5}px)`,
          background:
            "radial-gradient(circle, rgba(200,200,220,0.5) 0%, transparent 60%)",
          animation: "breathe 12s ease-in-out infinite reverse",
        }}
      />
    </div>
  )
}
