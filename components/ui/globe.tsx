"use client"

import { useEffect, useRef, useState } from "react"
import createGlobe, { type COBEOptions } from "cobe"
import { useMotionValue, useSpring } from "motion/react"

import { cn } from "@/lib/utils"
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion"

const MOVEMENT_DAMPING = 1400

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 1,
  diffuse: 1.2,
  mapSamples: 16000,
  mapBrightness: 5,
  baseColor: [0.25, 0.5, 0.34], // field-green landmasses
  markerColor: [200 / 255, 240 / 255, 74 / 255], // court (unused — no markers)
  glowColor: [0.32, 0.58, 0.36], // green rim glow
  markers: [],
}

export function Globe({
  className,
  config = GLOBE_CONFIG,
}: {
  className?: string
  config?: COBEOptions
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const phiRef = useRef(0)
  const widthRef = useRef(0)
  const pointerInteracting = useRef<number | null>(null)
  const pointerInteractionMovement = useRef(0)
  // Only run the WebGL render loop while the globe is on (or near) screen.
  const [visible, setVisible] = useState(false)
  // The spin is driven from requestAnimationFrame, not CSS, so the global
  // `prefers-reduced-motion` rule in globals.css (which shortens CSS animations
  // and transitions) never reached it: the globe kept turning, indefinitely,
  // beside the contact details for visitors who had asked for less motion.
  // With the preference set it is drawn at rest; dragging still turns it.
  const reduced = usePrefersReducedMotion()

  const r = useMotionValue(0)
  const rs = useSpring(r, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  })

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? "grabbing" : "grab"
    }
  }

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current
      pointerInteractionMovement.current = delta
      r.set(r.get() + delta / MOVEMENT_DAMPING)
    }
  }

  // Toggle `visible` as the globe scrolls in/out of view.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "200px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return

    const canvas = canvasRef.current
    if (!canvas) return

    const onResize = () => {
      widthRef.current = canvas.offsetWidth
    }

    window.addEventListener("resize", onResize)
    onResize()

    const globe = createGlobe(canvas, {
      ...config,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
    })

    // cobe v2 dropped the `onRender` callback and no longer runs its own
    // animation loop — the caller drives it by calling `update()` per frame.
    let frame = 0
    const tick = () => {
      // `=== null` rather than falsy: a pointer at clientX 0 is a real drag.
      if (pointerInteracting.current === null && !reduced) phiRef.current += 0.005
      globe.update({
        phi: phiRef.current + rs.get(),
        width: widthRef.current * 2,
        height: widthRef.current * 2,
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const fadeIn = setTimeout(() => {
      canvas.style.opacity = "1"
    }, 0)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(fadeIn)
      globe.destroy()
      window.removeEventListener("resize", onResize)
      canvas.style.opacity = "0"
    }
  }, [rs, config, visible, reduced])

  return (
    <div
      ref={containerRef}
      className={cn(
        "absolute inset-0 mx-auto aspect-square w-full max-w-150",
        className
      )}
    >
      <canvas
        className="size-full opacity-0 transition-opacity duration-500"
        style={{ contain: "layout paint size" }}
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX
          updatePointerInteraction(e.clientX)
        }}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  )
}
