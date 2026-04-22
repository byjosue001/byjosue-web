"use client"

import Link from "next/link"

export function BackButton() {
  return (
    <Link
      href="/"
      className="mb-16 inline-flex items-center gap-1.5 text-sm text-neutral-400 opacity-20 transition-all duration-700 hover:text-white hover:opacity-100 hover:[text-shadow:_0_0_15px_rgba(255,255,255,0.25)]"
    >
      <span className="text-lg">&#8592;</span>
      <span>Volver</span>
    </Link>
  )
}
