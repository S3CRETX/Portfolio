"use client"
import { useEffect, useState } from "react"

function FloatingDot({ className }: { className: string }) {
  const [style, setStyle] = useState<React.CSSProperties | null>(null)

  useEffect(() => {
    // Generate randomness only on client
    setStyle({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 8}s`,
      animationDuration: `${4 + Math.random() * 6}s`,
      filter: "blur(0.5px)",
    })
  }, [])

  if (!style) return null // nothing on server, prevents mismatch

  return (
    <div
      className={`absolute w-2 h-2 rounded-full animate-float shadow-lg ${className}`}
      style={style}
    />
  )
}

export default function FloatingDots() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 25 }).map((_, i) => (
        <FloatingDot
          key={i}
          className={i % 4 === 0 ? "bg-secondary/40" : "bg-primary/20"}
        />
      ))}
    </div>
  )
}
