'use client'

import { Ghost } from 'lucide-react'
import { useEffect, useRef } from 'react'

export default function GhostCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cursor = cursorRef.current

    if (!pointer.matches || reducedMotion.matches || !cursor) return

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let positioned = false
    let animationFrame = 0
    let previousX = 0
    let previousY = 0

    const animate = () => {
      currentX += (targetX - currentX) * 0.28
      currentY += (targetY - currentY) * 0.28
      // Only update the compositor transform; avoid layout/style work while moving.
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
      const speed = Math.hypot(targetX - previousX, targetY - previousY)
      cursor.style.setProperty('--cursor-speed', String(Math.min(1, speed / 28)))
      previousX = currentX
      previousY = currentY

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        animationFrame = 0
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return

      targetX = event.clientX
      targetY = event.clientY
      if (!positioned) {
        currentX = targetX
        currentY = targetY
        positioned = true
      }

      cursor.classList.add('is-visible')
      const target = event.target
      const interactive = target instanceof Element && target.closest('a, button, [role="button"], [tabindex]')
      const textInput = target instanceof Element && target.closest('input, textarea, [contenteditable="true"]')
      cursor.classList.toggle('is-interactive', Boolean(interactive))
      cursor.classList.toggle('is-text', Boolean(textInput))

      if (!animationFrame) animationFrame = requestAnimationFrame(animate)
    }

    const hideCursor = () => {
      cursor.classList.remove('is-visible', 'is-interactive', 'is-text')
    }

    document.documentElement.classList.add('ghost-cursor-enabled')
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('blur', hideCursor)
    document.documentElement.addEventListener('pointerleave', hideCursor)

    return () => {
      document.documentElement.classList.remove('ghost-cursor-enabled')
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('blur', hideCursor)
      document.documentElement.removeEventListener('pointerleave', hideCursor)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div ref={cursorRef} className="ghost-cursor" aria-hidden="true">
      <span className="ghost-cursor-halo" />
      <Ghost className="ghost-cursor-icon" strokeWidth={1.7} />
      <span className="ghost-cursor-spark ghost-cursor-spark-one" />
      <span className="ghost-cursor-spark ghost-cursor-spark-two" />
    </div>
  )
}
